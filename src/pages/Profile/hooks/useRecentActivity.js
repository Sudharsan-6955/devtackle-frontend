import { useQuery } from "@tanstack/react-query";

import { getMyActivityApi } from "../../../api/user.api";
import { PROFILE_KEYS } from "../../../features/profile/profile.keys";
import { useAuth } from "../../../context/useAuth";

const RECENT_ACTIVITY_LIMIT = 6;
const RECENT_ACTIVITY_DAYS = 3;
const STALE_TIME = 5 * 60 * 1000;

// ========================================
// RECENT ACTIVITY HELPERS
// ========================================

const isWithinRecentDays = (date, days) => {
  if (!date) return false;

  const activityDate = new Date(date);

  if (Number.isNaN(activityDate.getTime())) {
    return false;
  }

  const cutoffDate = new Date();

  cutoffDate.setDate(
    cutoffDate.getDate() - days
  );

  return activityDate >= cutoffDate;
};

const sortByNewest = (activities) => {
  return [...activities].sort(
    (a, b) =>
      new Date(b.createdAt) -
      new Date(a.createdAt)
  );
};

// ========================================
// RECENT ACTIVITY HOOK
// ========================================

export const useRecentActivity = () => {
  const { user } = useAuth();

  const recentActivityQuery = useQuery({
    queryKey: PROFILE_KEYS.recentActivity,

    queryFn: () =>
      getMyActivityApi({
        page: 1,
        limit: RECENT_ACTIVITY_LIMIT,
      }),

    enabled: Boolean(user),
    staleTime: STALE_TIME,
  });

  const activities = recentActivityQuery.data?.data || [];

  const recentActivities = sortByNewest(
    activities.filter((activity) =>
      isWithinRecentDays(
        activity?.createdAt,
        RECENT_ACTIVITY_DAYS
      )
    )
  ).slice(0, RECENT_ACTIVITY_LIMIT);

  return {
    recentActivities,

    isRecentActivityLoading:
      recentActivityQuery.isLoading,

    isRecentActivityFetching:
      recentActivityQuery.isFetching,

    refetchRecentActivity:
      recentActivityQuery.refetch,
  };
};