import api from "../axios";

export const getProblemApi = async (problemId) => {
  const response = await api.get(`/problems/${problemId}`);
  return response.data;
};

export const getSolutionsApi = async (problemId) => {
  const response = await api.get(
    `/problems/${problemId}/solutions`
  );
  return response.data;
};

export const createSolutionApi = async ({
  problemId,
  content,
}) => {
  const response = await api.post(
    `/problems/${problemId}/solutions`,
    {
      content,
    }
  );

  return response.data;
};

export const updateSolutionApi = async ({
  solutionId,
  content,
}) => {
  const response = await api.patch(
    `/solutions/${solutionId}`,
    {
      content,
    }
  );

  return response.data;
};

export const deleteSolutionApi = async (solutionId) => {
  const response = await api.delete(
    `/solutions/${solutionId}`
  );

  return response.data;
};

export const acceptSolutionApi = async (solutionId) => {
  const response = await api.patch(
    `/solutions/${solutionId}/accept`
  );

  return response.data;
};