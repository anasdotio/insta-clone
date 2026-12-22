import { useContext } from "react";
import { FollowContext } from "../follow.context";
import {
  followingUserApi,
  followersUserApi,
  followUserApi,
  otherUserApi,
} from "../services/follow.api";

export const useFollow = () => {
  const {
    loading,
    error,
    following,
    followers,
    setLoading,
    setError,
    otherUser,
    setFollowing,
    setFollowers,
    setOtherUser,
  } = useContext(FollowContext);

  const handleGetFollowLists = async () => {
    setLoading(true);
    setError(null);
    try {
      const [followingResponse, followersResponse, otherUsersResponse] =
        await Promise.all([
          followingUserApi(),
          followersUserApi(),
          otherUserApi(),
        ]);
      setFollowing(followingResponse.data ?? []);
      setFollowers(followersResponse.data ?? []);
      setOtherUser(otherUsersResponse.data ?? []);
    } catch (requestError) {
      setError(requestError);
    } finally {
      setLoading(false);
    }
  };

  const handleFollowUser = async (userId) => {
    setLoading(true);
    setError(null);
    try {
      await followUserApi(userId);
      const response = await followingUserApi();
      setFollowing(response.data ?? []);
      setLoading(false);
    } catch (requestError) {
      setError(requestError);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    following,
    followers,
    otherUser,
    handleGetFollowLists,
    handleFollowUser,
  };
};
