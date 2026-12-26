import { Worker } from "bullmq";
import IORedis from "ioredis";
import { toFile } from "@imagekit/nodejs";
import imagekit from "../config/imagekit.config.js";
import postModel from "../models/post.model.js";

export const startPostUploadWorker = () => {
  const connection = new IORedis(
    process.env.REDIS_URL || "redis://127.0.0.1:6379",
    { maxRetriesPerRequest: null },
  );

  return new Worker(
    "post-image-uploads",
    async (job) => {
      const post = await postModel.findById(job.data.postId);
      if (!post) {
        return;
      }

      await postModel.findByIdAndUpdate(job.data.postId, {
        uploadStatus: "processing",
        uploadError: null,
      });

      try {
        const response = await imagekit.files.upload({
          file: await toFile(Buffer.from(job.data.image, "base64"), "image"),
          fileName: `post-${job.data.postId}`,
          folder: "insta-clone",
        });

        await postModel.findByIdAndUpdate(job.data.postId, {
          postMedia: {
            imgUrl: response.url,
            id: response.fileId,
          },
          uploadStatus: "completed",
          uploadError: null,
        });
      } catch (error) {
        if (job.attemptsMade + 1 >= job.opts.attempts) {
          await postModel.findByIdAndUpdate(job.data.postId, {
            uploadStatus: "failed",
            uploadError: "Image upload failed. Please create the post again.",
          });
        }
        throw error;
      }
    },
    { connection },
  );
};
