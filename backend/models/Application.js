import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    workId: { type: mongoose.Schema.Types.ObjectId, ref: "Work", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    firstName: String,
    lastName: String,
    village: String,
    city: String,
    phone:Number,
    email: String,
  },
  { timestamps: true }
);

const Application = mongoose.models.Application || mongoose.model("Application", applicationSchema);
export default Application;
