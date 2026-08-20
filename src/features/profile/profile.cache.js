import { PROFILE_KEYS } from "./profile.keys";

export const invalidateProfileProblems = async (
  queryClient
) => {
  await queryClient.invalidateQueries({
    queryKey: PROFILE_KEYS.problems,
  });

  await queryClient.invalidateQueries({
    queryKey: PROFILE_KEYS.stats,
  });

  await queryClient.invalidateQueries({
    queryKey: PROFILE_KEYS.activity,
  });
};

export const invalidateProfileSolutions = async (
  queryClient
) => {
  await queryClient.invalidateQueries({
    queryKey: PROFILE_KEYS.solutions,
  });

  await queryClient.invalidateQueries({
    queryKey: PROFILE_KEYS.stats,
  });

  await queryClient.invalidateQueries({
    queryKey: PROFILE_KEYS.activity,
  });
};

export const invalidateProfileBookmarks = async (
  queryClient
) => {
  await queryClient.invalidateQueries({
    queryKey: PROFILE_KEYS.bookmarks,
  });

  await queryClient.invalidateQueries({
    queryKey: PROFILE_KEYS.stats,
  });

  await queryClient.invalidateQueries({
    queryKey: PROFILE_KEYS.activity,
  });
};