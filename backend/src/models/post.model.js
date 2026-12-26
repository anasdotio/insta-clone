import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    caption: {
      type: String,
      required: true,
    },
    postMedia: {
      imgUrl: {
        type: String,
      },
      id: {
        type: String,
      },
    },
    uploadStatus: {
      type: String,
      enum: ["queued", "processing", "completed", "failed"],
      default: "completed",
    },
    uploadError: {
      type: String,
      default: null,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Post", postSchema);
