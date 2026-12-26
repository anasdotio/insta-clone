import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "../../../queryKeys";
import {
  followersUserApi,
  followingUserApi,
  followUserApi,
  otherUserApi,
} from "../services/follow.api";

export const useFollowLists = () => {
  const followingQuery = useQuery({
    queryKey: queryKeys.follow.following,
    queryFn: async () => (await followingUserApi()).data ?? [],
  });
  const followersQuery = useQuery({
    queryKey: queryKeys.follow.followers,
    queryFn: async () => (await followersUserApi()).data ?? [],
  });
  const otherUsersQuery = useQuery({
    queryKey: queryKeys.follow.otherUsers,
    queryFn: async () => (await otherUserApi()).data ?? [],
  });

  return {
    following: followingQuery.data || [],
    followers: followersQuery.data || [],
    otherUser: otherUsersQuery.data || [],
    loading:
      followingQuery.isPending ||
      followersQuery.isPending ||
      otherUsersQuery.isPending,
    error:
      followingQuery.error ||
      followersQuery.error ||
      otherUsersQuery.error,
  };
};

export const useFollowUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: followUserApi,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: queryKeys.follow.following,
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.follow.followers,
        }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.follow.otherUsers,
        }),
      ]),
  });
};
