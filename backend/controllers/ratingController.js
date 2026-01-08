import User from "../models/User.js";
import Sentiment from "sentiment";

const sentiment = new Sentiment();

export const addRating = async (req, res) => {
  try {
    const labourId = req.params.labourId;
    const raterId = req.user._id;
    const { workId, score, comment } = req.body;

    if (!score) return res.status(400).json({ message: "Score is required" });

    const labour = await User.findById(labourId);
    if (!labour) return res.status(404).json({ message: "Labour not found" });

    if (!labour.ratings) labour.ratings = [];

    // Prevent duplicate ratings
    const alreadyRated = labour.ratings.some(
      (r) => r.from.toString() === raterId.toString() && r.workId.toString() === workId
    );
    if (alreadyRated) {
      return res.status(400).json({ message: "You have already rated this work" });
    }

    // Sentiment adjustment
    let sentimentScore = 0;
    if (comment && comment.trim() !== "") {
      const analysis = sentiment.analyze(comment);
      if (analysis.score > 0) sentimentScore = 0.5;
      else if (analysis.score < 0) sentimentScore = -0.5;
    }

    let finalScore = Number(score) + sentimentScore;
    finalScore = Math.max(1, Math.min(5, finalScore)); // clamp between 1-5

    labour.ratings.push({ from: raterId, workId, score: finalScore, comment });

    const totalScore = labour.ratings.reduce((sum, r) => sum + r.score, 0);
    labour.averageRating = Number((totalScore / labour.ratings.length).toFixed(2));


    const lowRatingsCount = labour.ratings.filter(r => r.score < 2).length;

    const negativeComments = labour.ratings.filter(
      (r) => sentiment.analyze(r.comment || "").score < 0
    ).length;


    if (labour.isRestricted) {
      // Lift restriction if average >= 4
      if (labour.averageRating >= 4) {
        labour.isRestricted = false;
        labour.restrictedUntil = null;
        labour.notifications.push({
          message: "🎉 Congratulations! Your restriction has been lifted due to improved ratings.",
          date: new Date(),
          seen: false,
        });

        // Remove restriction for accounts with same phone
        await User.updateMany(
          { phone: labour.phone, _id: { $ne: labour._id } },
          { isRestricted: false, restrictedUntil: null }
        );
      }
    } else {
      // Apply restriction if rating < 2 from 3+ ratings OR negative comments >= 3
      if (lowRatingsCount >= 3 || negativeComments >= 3) {
        const restrictionDays = 45;
        const restrictionEnd = new Date();
        restrictionEnd.setDate(restrictionEnd.getDate() + restrictionDays);

        labour.isRestricted = true;
        labour.restrictedUntil = restrictionEnd;

        labour.notifications.push({
          message: `🚫 Restricted for ${restrictionDays} days due to multiple low ratings or negative comments.`,
          date: new Date(),
          seen: false,
        });

        // Apply restriction for all accounts with same phone
        await User.updateMany(
          { phone: labour.phone, _id: { $ne: labour._id } },
          {
            isRestricted: true,
            restrictedUntil: restrictionEnd,
            $push: {
              notifications: {
                message: `🚫 Account linked to phone ${labour.phone} restricted until ${restrictionEnd.toDateString()}.`,
                date: new Date(),
                seen: false,
              },
            },
          }
        );
      } else if (labour.averageRating < 3) {
        // Notify user to improve work quality
        labour.notifications.push({
          message: `⚠️ Please improve your work quality. Your average rating is ${labour.averageRating}.`,
          date: new Date(),
          seen: false,
        });
      }
    }

    await labour.save();

    res.status(200).json({
      message: "Rating submitted successfully",
      updatedAverage: labour.averageRating,
      isRestricted: labour.isRestricted,
      restrictedUntil: labour.restrictedUntil,
    });
  } catch (err) {
    console.error("Error in addRating:", err);
    res.status(500).json({ message: "Server error" });
  }
};
