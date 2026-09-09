import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getNotificationsApi,
  markNotificationAsReadApi,
  markAllNotificationsAsReadApi,
} from "../../../api/notificationsApi/notification.api";
import { useAuth } from "../../../context/useAuth";

export const useNotifications = (enabled = true) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const notificationsQuery = useQuery({
    queryKey: ["notifications"],
    queryFn: getNotificationsApi,
    enabled: enabled && Boolean(user),
  });

  const markAsReadMutation = useMutation({
    mutationFn: markNotificationAsReadApi,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });

  const markAllAsReadMutation = useMutation({
    mutationFn: markAllNotificationsAsReadApi,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });

  return {
    notifications: notificationsQuery.data?.data || [],
    unreadCount:
      notificationsQuery.data?.unreadCount || 0,

    isLoading: notificationsQuery.isLoading,
    isError: notificationsQuery.isError,

    markAsRead: markAsReadMutation.mutate,
    markAllAsRead: markAllAsReadMutation.mutate,

    isMarkingAsRead: markAsReadMutation.isPending,
    isMarkingAllAsRead:
      markAllAsReadMutation.isPending,
  };
};