import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMeApi, loginApi, registerApi } from "../services/auth.api";
import { queryKeys } from "../../../queryKeys";

export const useAuth = () => {
  const queryClient = useQueryClient();
  const userQuery = useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: async () => {
      try {
        const response = await getMeApi();
        return response.data;
      } catch (error) {
        if (error.status === 401) return null;
        throw error;
      }
    },
    retry: false,
    staleTime: 5 * 60_000,
  });

  const loginMutation = useMutation({
    mutationFn: async ({ email, password }) => {
      const response = await loginApi(email, password);
      return response.data;
    },
    onSuccess: (user) => queryClient.setQueryData(queryKeys.auth.me, user),
  });

  const registerMutation = useMutation({
    mutationFn: async ({ username, email, password }) => {
      const response = await registerApi(username, email, password);
      return response.data;
    },
    onSuccess: (user) => queryClient.setQueryData(queryKeys.auth.me, user),
  });

  return {
    user: userQuery.data ?? null,
    initializing: userQuery.isPending,
    authError: userQuery.error,
    refetchUser: userQuery.refetch,
    loading: loginMutation.isPending || registerMutation.isPending,
    error:
      loginMutation.error ||
      registerMutation.error ||
      (userQuery.isError ? userQuery.error : null),
    handleLogin: loginMutation.mutate,
    handleRegister: registerMutation.mutate,
  };
};
