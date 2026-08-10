import api from "../axios";

/*
|--------------------------------------------------------------------------
| Get All Problems
|--------------------------------------------------------------------------
*/

export const getProblemsApi = async (params = {}) => {
  const { data } = await api.get("/problems", {
    params,
  });

  return data;
};

/*
|--------------------------------------------------------------------------
| Get Single Problem
|--------------------------------------------------------------------------
*/

export const getProblemApi = async (id) => {
  const { data } = await api.get(`/problems/${id}`);

  return data;
};

/*
|--------------------------------------------------------------------------
| Create Problem
|--------------------------------------------------------------------------
*/

export const createProblemApi = async (problemData) => {
  const { data } = await api.post("/problems", problemData);

  return data;
};

/*
|--------------------------------------------------------------------------
| Update Problem
|--------------------------------------------------------------------------
*/

export const updateProblemApi = async ({ id, problemData }) => {
  const { data } = await api.patch(`/problems/${id}`, problemData);

  return data;
};

/*
|--------------------------------------------------------------------------
| Delete Problem
|--------------------------------------------------------------------------
*/

export const deleteProblemApi = async (id) => {
  const { data } = await api.delete(`/problems/${id}`);

  return data;
};

/*
|--------------------------------------------------------------------------
| Trending Problems
|--------------------------------------------------------------------------
*/

export const getTrendingProblemsApi = async (limit = 10) => {
  const { data } = await api.get("/problems/trending", {
    params: { limit },
  });

  return data;
};

/* -------------------------------------------------------------------------- */
/* Toggle Problem Like                                                        */
/* -------------------------------------------------------------------------- */

export const toggleProblemLikeApi = async (problemId) => {
  const { data } = await api.post(`/votes/problems/${problemId}/like`);

  return data;
};