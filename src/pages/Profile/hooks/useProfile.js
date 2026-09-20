import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  getMeApi,
  getMyStatsApi,
  getMyActivityApi,
  getMyProblemsApi,
  getMySolutionsApi,
  getMyBookmarksApi,
  updateMeApi,
  updateAvatarApi,
  deleteAvatarApi,
} from "../../../api/user.api";

import { PROFILE_KEYS } from "../../../features/profile/profile.keys";
import { useAuth } from "../../../context/useAuth";
import { setStoredUser } from "../../../utils/tokenStorage";

const PAGE_SIZE = 10;
const STALE_TIME = 5 * 60 * 1000;
const GC_TIME = 15 * 60 * 1000;

// ========================================
// INFINITE QUERY CONFIG
// ========================================

const getNextPageParam = (lastPage) => {
  if (!lastPage?.pagination?.hasMore) {
    return undefined;
  }

  return lastPage.pagination.page + 1;
};

const getPageParam = ({ pageParam = 1 }) => pageParam;

// ========================================
// PROFILE HOOK
// ========================================

export const useProfile = (activeTab = null) => {
  const queryClient = useQueryClient();
  const { user: authUser, setUser } = useAuth();

  // ========================================
  // PROFILE (Instant Initial Render from Auth)
  // ========================================

  const profileQuery = useQuery({
    queryKey: PROFILE_KEYS.me,
    queryFn: getMeApi,
    initialData: authUser ? { success: true, user: authUser } : undefined,
    enabled: Boolean(authUser),
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
  });

  // ========================================
  // STATS
  // ========================================

  const statsQuery = useQuery({
    queryKey: PROFILE_KEYS.stats,
    queryFn: getMyStatsApi,
    enabled: Boolean(authUser),
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
  });

  // ========================================
  // ACTIVITY
  // ========================================

  const activityQuery = useInfiniteQuery({
    queryKey: PROFILE_KEYS.activity,
    queryFn: ({ pageParam }) =>
      getMyActivityApi({
        page: getPageParam({ pageParam }),
        limit: PAGE_SIZE,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: activeTab === "Activity" && Boolean(authUser),
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
  });

  // ========================================
  // MY PROBLEMS
  // ========================================

  const problemsQuery = useInfiniteQuery({
    queryKey: PROFILE_KEYS.problems,
    queryFn: ({ pageParam }) =>
      getMyProblemsApi({
        page: getPageParam({ pageParam }),
        limit: PAGE_SIZE,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: activeTab === "Problems" && Boolean(authUser),
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
  });

  // ========================================
  // MY SOLUTIONS
  // ========================================

  const solutionsQuery = useInfiniteQuery({
    queryKey: PROFILE_KEYS.solutions,
    queryFn: ({ pageParam }) =>
      getMySolutionsApi({
        page: getPageParam({ pageParam }),
        limit: PAGE_SIZE,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: activeTab === "Solutions" && Boolean(authUser),
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
  });

  // ========================================
  // MY BOOKMARKS
  // ========================================

  const bookmarksQuery = useInfiniteQuery({
    queryKey: PROFILE_KEYS.bookmarks,
    queryFn: ({ pageParam }) =>
      getMyBookmarksApi({
        page: getPageParam({ pageParam }),
        limit: PAGE_SIZE,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: activeTab === "Bookmarks" && Boolean(authUser),
    staleTime: STALE_TIME,
    gcTime: GC_TIME,
    refetchOnWindowFocus: false,
  });

  // ========================================
  // PREFETCH TAB HELPER
  // ========================================

  const prefetchTab = (tabName) => {
    switch (tabName) {
      case "Problems":
        queryClient.prefetchInfiniteQuery({
          queryKey: PROFILE_KEYS.problems,
          queryFn: ({ pageParam }) =>
            getMyProblemsApi({ page: getPageParam({ pageParam }), limit: PAGE_SIZE }),
          initialPageParam: 1,
          staleTime: STALE_TIME,
        });
        break;
      case "Solutions":
        queryClient.prefetchInfiniteQuery({
          queryKey: PROFILE_KEYS.solutions,
          queryFn: ({ pageParam }) =>
            getMySolutionsApi({ page: getPageParam({ pageParam }), limit: PAGE_SIZE }),
          initialPageParam: 1,
          staleTime: STALE_TIME,
        });
        break;
      case "Bookmarks":
        queryClient.prefetchInfiniteQuery({
          queryKey: PROFILE_KEYS.bookmarks,
          queryFn: ({ pageParam }) =>
            getMyBookmarksApi({ page: getPageParam({ pageParam }), limit: PAGE_SIZE }),
          initialPageParam: 1,
          staleTime: STALE_TIME,
        });
        break;
      case "Activity":
        queryClient.prefetchInfiniteQuery({
          queryKey: PROFILE_KEYS.activity,
          queryFn: ({ pageParam }) =>
            getMyActivityApi({ page: getPageParam({ pageParam }), limit: PAGE_SIZE }),
          initialPageParam: 1,
          staleTime: STALE_TIME,
        });
        break;
      default:
        break;
    }
  };

  // ========================================
  // UPDATE PROFILE
  // ========================================

  const updateProfileMutation = useMutation({
    mutationFn: updateMeApi,

    onSuccess: (response) => {
      queryClient.setQueryData(
        PROFILE_KEYS.me,
        response
      );
      if (response?.user) {
        setUser?.(response.user);
        setStoredUser(response.user);
      }
    },
  });

  // ========================================
  // UPLOAD AVATAR
  // ========================================

  const avatarMutation = useMutation({
    mutationFn: updateAvatarApi,

    onSuccess: (response) => {
      queryClient.setQueryData(
        PROFILE_KEYS.me,
        response
      );
      if (response?.user) {
        setUser?.(response.user);
        setStoredUser(response.user);
      }
    },
  });

  // ========================================
  // DELETE AVATAR
  // ========================================

  const deleteAvatarMutation = useMutation({
    mutationFn: deleteAvatarApi,

    onSuccess: (response) => {
      queryClient.setQueryData(
        PROFILE_KEYS.me,
        response
      );
      if (response?.user) {
        setUser?.(response.user);
        setStoredUser(response.user);
      }
    },
  });

  // ========================================
  // REFRESH PROFILE
  // ========================================

  const refreshProfile = async () => {
    const requests = [
      profileQuery.refetch(),
      statsQuery.refetch(),
    ];

    switch (activeTab) {
      case "Problems":
        requests.push(
          problemsQuery.refetch()
        );
        break;

      case "Solutions":
        requests.push(
          solutionsQuery.refetch()
        );
        break;

      case "Bookmarks":
        requests.push(
          bookmarksQuery.refetch()
        );
        break;

      case "Activity":
        requests.push(
          activityQuery.refetch()
        );
        break;

      default:
        break;
    }

    await Promise.all(requests);
  };

  // ========================================
  // RETURN
  // ========================================

  return {
    // ----------------------------------------
    // PROFILE
    // ----------------------------------------

    profile:
      profileQuery.data?.user || null,

    stats:
      statsQuery.data?.data || null,

    // ----------------------------------------
    // ACTIVITY
    // PROFILE ACTIVITY TAB
    // ----------------------------------------

    activity:
      activityQuery.data?.pages?.flatMap(
        (page) => page.data || []
      ) || [],

    hasMoreActivity:
      activityQuery.hasNextPage,

    isLoadingMoreActivity:
      activityQuery.isFetchingNextPage,

    loadMoreActivity:
      activityQuery.fetchNextPage,

    // ----------------------------------------
    // PROBLEMS
    // ----------------------------------------

    problems:
      problemsQuery.data?.pages?.flatMap(
        (page) => page.data || []
      ) || [],

    hasMoreProblems:
      problemsQuery.hasNextPage,

    isLoadingMoreProblems:
      problemsQuery.isFetchingNextPage,

    loadMoreProblems:
      problemsQuery.fetchNextPage,

    // ----------------------------------------
    // SOLUTIONS
    // ----------------------------------------

    solutions:
      solutionsQuery.data?.pages?.flatMap(
        (page) => page.data || []
      ) || [],

    hasMoreSolutions:
      solutionsQuery.hasNextPage,

    isLoadingMoreSolutions:
      solutionsQuery.isFetchingNextPage,

    loadMoreSolutions:
      solutionsQuery.fetchNextPage,

    // ----------------------------------------
    // BOOKMARKS
    // ----------------------------------------

    bookmarks:
      bookmarksQuery.data?.pages?.flatMap(
        (page) => page.data || []
      ) || [],

    hasMoreBookmarks:
      bookmarksQuery.hasNextPage,

    isLoadingMoreBookmarks:
      bookmarksQuery.isFetchingNextPage,

    loadMoreBookmarks:
      bookmarksQuery.fetchNextPage,

    // ----------------------------------------
    // LOADING STATES
    // ----------------------------------------

    isLoading:
      (profileQuery.isLoading && !profileQuery.data) ||
      (statsQuery.isLoading && !statsQuery.data),

    isProfileLoading:
      profileQuery.isLoading,

    isStatsLoading:
      statsQuery.isLoading,

    isActivityLoading:
      activityQuery.isLoading,

    isProblemsLoading:
      problemsQuery.isLoading,

    isSolutionsLoading:
      solutionsQuery.isLoading,

    isBookmarksLoading:
      bookmarksQuery.isLoading,

    // ----------------------------------------
    // FETCHING STATES
    // ----------------------------------------

    isProfileFetching:
      profileQuery.isFetching,

    isStatsFetching:
      statsQuery.isFetching,

    isActivityFetching:
      activityQuery.isFetching,

    isProblemsFetching:
      problemsQuery.isFetching,

    isSolutionsFetching:
      solutionsQuery.isFetching,

    isBookmarksFetching:
      bookmarksQuery.isFetching,

    // ----------------------------------------
    // PREFETCHING
    // ----------------------------------------

    prefetchTab,

    // ----------------------------------------
    // MUTATIONS
    // ----------------------------------------

    updateProfile:
      updateProfileMutation.mutateAsync,

    uploadAvatar:
      avatarMutation.mutateAsync,

    removeAvatar:
      deleteAvatarMutation.mutateAsync,

    // ----------------------------------------
    // MUTATION STATES
    // ----------------------------------------

    isUpdating:
      updateProfileMutation.isPending,

    isUploadingAvatar:
      avatarMutation.isPending,

    isRemovingAvatar:
      deleteAvatarMutation.isPending,

    // ----------------------------------------
    // INDIVIDUAL REFRESH
    // ----------------------------------------

    refetchProfile:
      profileQuery.refetch,

    refetchStats:
      statsQuery.refetch,

    refetchActivity:
      activityQuery.refetch,

    refetchProblems:
      problemsQuery.refetch,

    refetchSolutions:
      solutionsQuery.refetch,

    refetchBookmarks:
      bookmarksQuery.refetch,

    // ----------------------------------------
    // REFRESH ACTIVE PROFILE DATA
    // ----------------------------------------

    refreshProfile,
  };
};