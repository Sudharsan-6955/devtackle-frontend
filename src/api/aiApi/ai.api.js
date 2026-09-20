import api from "../axios";

/**
 * Get AI Quick Summary for a problem (Goal, Error, Tech Stack)
 * Public / cached
 */
export const getProblemAiSummaryApi = async (problemId) => {
  const { data } = await api.get(`/ai/problems/${problemId}/ai-summary`);
  return data;
};

/**
 * Get AI Step-by-Step Debug Hint & Code Fix
 * Protected: Returns hint if unlocked, or 403 with isLocked if paywalled
 */
export const getProblemAiHintApi = async (problemId) => {
  const { data } = await api.get(`/ai/problems/${problemId}/ai-hint`);
  return data;
};

/**
 * Unlock AI Debug Hint using 1 AI Credit from user balance
 * Protected
 */
export const unlockAiHintWithCreditApi = async (problemId) => {
  const { data } = await api.post(`/ai/problems/${problemId}/ai-hint/unlock-credit`);
  return data;
};
