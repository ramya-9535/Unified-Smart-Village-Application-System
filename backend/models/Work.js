import mongoose from "mongoose";

const workSchema = new mongoose.Schema(
  {
    typeOfWork: { type: String, required: true },
    workersNeeded: { type: Number, required: true },
    lastDate: { type: String, required: true },
    workDate: { type: String, required: true },
    user: {
      id: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      firstName: String,
      lastName: String,
      village: String,
      city: String,
      phone:Number,
      email: String,
      
    },
    appliedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

const Work = mongoose.model("Work", workSchema);
export default Work;
