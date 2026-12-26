import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  createPostApi,
  deletePostApi,
  getFeedApi,
  getPostByIdApi,
  getPostStatusesApi,
  likePostApi,
} from "../services/post.api";
import { queryKeys } from "../../../queryKeys";

export const useFeed = () =>
  useQuery({
    queryKey: queryKeys.posts.feed,
    queryFn: async () => {
      const response = await getFeedApi();
      return response.data;
    },
  });

export const usePostById = (postId, initialPost) =>
  useQuery({
    queryKey: queryKeys.posts.detail(postId),
    queryFn: async () => {
      const response = await getPostByIdApi(postId);
      return response.data;
    },
    enabled: Boolean(postId),
    initialData: initialPost || undefined,
  });

export const usePostStatuses = () =>
  useQuery({
    queryKey: queryKeys.posts.statuses,
    queryFn: async () => {
      const response = await getPostStatusesApi();
      return response.data;
    },
    refetchInterval: (query) =>
      query.state.data?.some((post) =>
        ["queued", "processing"].includes(post.uploadStatus),
      )
        ? 3000
        : false,
  });

export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPostApi,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.posts.feed }),
        queryClient.invalidateQueries({ queryKey: queryKeys.posts.statuses }),
      ]),
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePostApi,
    onSuccess: (_response, postId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.posts.feed }),
        queryClient.removeQueries({
          queryKey: queryKeys.posts.detail(postId),
          exact: true,
        }),
      ]),
  });
};

export const useLikePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: likePostApi,
    onMutate: async (postId) => {
      const feedKey = queryKeys.posts.feed;
      const detailKey = queryKeys.posts.detail(postId);

      await Promise.all([
        queryClient.cancelQueries({ queryKey: feedKey }),
        queryClient.cancelQueries({ queryKey: detailKey }),
      ]);

      const previousFeed = queryClient.getQueryData(feedKey);
      const previousPost = queryClient.getQueryData(detailKey);
      const toggleLike = (post) => ({
        ...post,
        isLiked: !post.isLiked,
        likesCount: Math.max(
          0,
          (post.likesCount || 0) + (post.isLiked ? -1 : 1),
        ),
      });

      queryClient.setQueryData(feedKey, (posts) =>
        posts?.map((post) =>
          post._id === postId ? toggleLike(post) : post,
        ),
      );
      queryClient.setQueryData(
        detailKey,
        previousPost ? toggleLike(previousPost) : previousPost,
      );

      return { previousFeed, previousPost, feedKey, detailKey };
    },
    onError: (_error, _postId, context) => {
      if (context?.previousFeed !== undefined) {
        queryClient.setQueryData(context.feedKey, context.previousFeed);
      }
      if (context?.previousPost !== undefined) {
        queryClient.setQueryData(context.detailKey, context.previousPost);
      }
    },
    onSettled: (_response, _error, postId) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.posts.feed }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.posts.detail(postId),
        }),
      ]),
  });
};
