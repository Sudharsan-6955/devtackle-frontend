import api from "./axios";

// ========================================
// GET CURRENT USER PROFILE
// ========================================

export const getMeApi = async () => {
  const response = await api.get("/users/me");

  return response.data;
};

// ========================================
// GET CURRENT USER STATS
// ========================================

export const getMyStatsApi = async () => {
  const response = await api.get("/users/me/stats");

  return response.data;
};

// ========================================
// GET CURRENT USER STREAK SUMMARY
// ========================================

export const getMyStreakApi = async () => {
  const response = await api.get("/users/me/streak");

  return response.data;
};

// ========================================
// GET CURRENT USER ACTIVITY
// ========================================

export const getMyActivityApi = async ({
  page = 1,
  limit = 20,
} = {}) => {
  const response = await api.get("/users/me/activity", {
    params: {
      page,
      limit,
    },
  });

  return response.data;
};

// ========================================
// GET CURRENT USER PROBLEMS
// ========================================

export const getMyProblemsApi = async ({
  page = 1,
  limit = 10,
} = {}) => {
  const response = await api.get("/problems/me/problems", {
    params: {
      page,
      limit,
    },
  });

  return response.data;
};
// ========================================
// GET CURRENT USER SOLUTIONS
// ========================================

export const getMySolutionsApi = async ({
  page = 1,
  limit = 10,
} = {}) => {
  const response = await api.get("/solutions/me/solutions", {
    params: {
      page,
      limit,
    },
  });

  return response.data;
};

// ========================================
// GET CURRENT USER BOOKMARKS
// ========================================

export const getMyBookmarksApi = async ({
  page = 1,
  limit = 10,
} = {}) => {
  const response = await api.get("/bookmarks", {
    params: {
      page,
      limit,
    },
  });

  return response.data;
};
// ========================================
// UPDATE PROFILE
// ========================================

export const updateMeApi = async (data) => {
  const response = await api.patch("/users/me", data);

  return response.data;
};

// ========================================
// UPLOAD AVATAR
// ========================================

export const updateAvatarApi = async (file) => {
  const formData = new FormData();

  formData.append("avatar", file);

  const response = await api.patch(
    "/users/avatar",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

// ========================================
// DELETE AVATAR
// ========================================

export const deleteAvatarApi = async () => {
  const response = await api.delete("/users/avatar");

  return response.data;
};