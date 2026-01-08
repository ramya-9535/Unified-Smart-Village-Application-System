import express from "express";
import fetch from "node-fetch"; // if using ESM, ensure you have installed it
const router = express.Router();

router.post("/recommend", async (req, res) => {
  try {
    const flaskResponse = await fetch("http://127.0.0.1:5000/predict_crop", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    });

    const data = await flaskResponse.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching from Flask:", error);
    res.status(500).json({ error: "Flask server not reachable" });
  }
});

export default router;
