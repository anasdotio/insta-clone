import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCreatePost } from "../hooks/usePost";

const CreatePost = () => {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);
  const createPostMutation = useCreatePost();
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!image) {
      return;
    }

    const formData = new FormData();
    formData.append("caption", caption);
    formData.append("image", image);

    createPostMutation.mutate(formData, {
      onSuccess: () => navigate("/posts/status"),
    });
  };

  return (
    <main className="min-h-screen bg-[#141414] py-2 text-[#f5f5f5]">
      <div className="mx-auto w-full max-w-2xl">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
        >
          <span aria-hidden="true">&larr;</span>
          Back to feed
        </Link>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#1c1c1c] shadow-xl shadow-black/20">
          <header className="border-b border-white/10 px-6 py-6 sm:px-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-fuchsia-300">
              Share a moment
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Create a post
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Choose an image and add a caption. You can leave while it uploads.
            </p>
          </header>

          <form
            className="flex flex-col gap-6 px-6 py-6 sm:px-8 sm:py-8"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="post-image"
                className="text-sm font-medium text-zinc-200"
              >
                Image
              </label>
              <input
                id="post-image"
                name="image"
                type="file"
                accept="image/*"
                required
                onChange={(event) => setImage(event.target.files?.[0] || null)}
                className="block w-full cursor-pointer rounded-xl border border-white/10 bg-black/20 text-sm text-zinc-400 file:mr-4 file:cursor-pointer file:border-0 file:bg-white/10 file:px-4 file:py-3 file:font-medium file:text-zinc-100 hover:file:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400"
              />
              <p className="text-xs text-zinc-500">
                Select an image from your device.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="post-caption"
                className="text-sm font-medium text-zinc-200"
              >
                Caption
              </label>
              <textarea
                id="post-caption"
                name="caption"
                rows="5"
                value={caption}
                onChange={(event) => setCaption(event.target.value)}
                placeholder="Write something about this moment..."
                className="w-full resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-fuchsia-400/70 focus:ring-2 focus:ring-fuchsia-400/20"
              />
            </div>

            {createPostMutation.isError && (
              <p
                role="alert"
                className="rounded-lg border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-300"
              >
                {createPostMutation.error.message ||
                  "Unable to publish your post."}
              </p>
            )}

            <button
              type="submit"
              disabled={createPostMutation.isPending || !image}
              className="inline-flex w-full items-center justify-center rounded-xl bg-fuchsia-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-fuchsia-400 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:self-end"
            >
              {createPostMutation.isPending ? "Queueing..." : "Share post"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default CreatePost;
