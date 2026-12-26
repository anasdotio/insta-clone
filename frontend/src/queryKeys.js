export const queryKeys = {
  auth: {
    me: ["auth", "me"],
  },
  comments: {
    byPost: (postId) => ["comments", "post", postId],
  },
  follow: {
    followers: ["follow", "followers"],
    following: ["follow", "following"],
    otherUsers: ["follow", "other-users"],
  },
  posts: {
    feed: ["posts", "feed"],
    detail: (postId) => ["posts", "detail", postId],
    statuses: ["posts", "statuses"],
  },
};
