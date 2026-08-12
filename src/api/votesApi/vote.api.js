import api from "../axios";

// Like / unlike a problem
export const toggleProblemLikeApi = async (problemId) => {
  const response = await api.post(
    `/votes/problems/${problemId}/like`
  );

  return response.data;
};

// Upvote / remove upvote from a solution
export const toggleSolutionUpvoteApi = async (solutionId) => {
  const response = await api.post(
    `/votes/solutions/${solutionId}/upvote`
  );

  return response.data;
};