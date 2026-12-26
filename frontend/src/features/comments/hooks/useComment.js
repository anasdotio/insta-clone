import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../../../queryKeys";
import { createComment, getCommentsByPostId } from "../services/comment.api";

export const useComment = (postId) => {
  const queryClient = useQueryClient();
  const commentsQuery = useQuery({
    queryKey: queryKeys.comments.byPost(postId),
    queryFn: async () => {
      const response = await getCommentsByPostId(postId);
      return response.data.comments;
    },
    enabled: Boolean(postId),
  });

  const createMutation = useMutation({
    mutationFn: createComment,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: queryKeys.comments.byPost(postId),
      }),
  });

  return {
    comments: commentsQuery.data || [],
    commentsLoading: commentsQuery.isPending,
    commentsError: commentsQuery.error,
    refetchComments: commentsQuery.refetch,
    createComment: createMutation.mutate,
    creatingComment: createMutation.isPending,
    createError: createMutation.error,
  };
};
