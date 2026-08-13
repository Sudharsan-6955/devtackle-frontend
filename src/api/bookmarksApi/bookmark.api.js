import api from "../axios";

// CREATE BOOKMARK
export const createBookmarkApi = async (problemId) => {
  const response = await api.post(`/bookmarks/${problemId}`);

  return response.data;
};

// REMOVE BOOKMARK
export const removeBookmarkApi = async (problemId) => {
  const response = await api.delete(`/bookmarks/${problemId}`);

  return response.data;
};

// GET MY BOOKMARKS
export const getBookmarksApi = async () => {
  const response = await api.get("/bookmarks");

  return response.data;
};