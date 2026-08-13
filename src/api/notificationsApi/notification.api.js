import api from "../axios";

// GET MY NOTIFICATIONS
export const getNotificationsApi = async () => {
  const response = await api.get("/notifications");

  return response.data;
};

// MARK ONE NOTIFICATION AS READ
export const markNotificationAsReadApi = async (notificationId) => {
  const response = await api.patch(
    `/notifications/${notificationId}/read`
  );

  return response.data;
};

// MARK ALL NOTIFICATIONS AS READ
export const markAllNotificationsAsReadApi = async () => {
  const response = await api.patch("/notifications/read-all");

  return response.data;
};