import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema(
  {
    from: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    workId: { type: mongoose.Schema.Types.ObjectId, ref: "Work", required: true },
    score: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, default: "" },
  },
  { timestamps: true }
);

const notificationSchema = new mongoose.Schema(
  {
    message: { type: String, required: true },
    date: { type: Date, default: Date.now },
    seen: { type: Boolean, default: false },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    village: { type: String, required: true },
    city: { type: String, required: true },
    phone: {
      type: String,
      required: true,
      match: [/^\d{10}$/, "Please enter a valid 10-digit phone number"],
    },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    ratings: [ratingSchema],
    averageRating: { type: Number, default: 0 },

    notifications: [notificationSchema],
    restrictedUntil: { type: Date, default: null },
    isRestricted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Auto calculate averageRating
userSchema.pre("save", function (next) {
  if (this.ratings && this.ratings.length > 0) {
    const total = this.ratings.reduce((sum, r) => sum + (r.score || 0), 0);
    this.averageRating = Number((total / this.ratings.length).toFixed(2));
  } else {
    this.averageRating = 0;
  }
  next();
});

const User = mongoose.models.User || mongoose.model("User", userSchema);
export default User;
