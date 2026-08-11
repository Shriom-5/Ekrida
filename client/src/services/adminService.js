import api from './api';

export const fetchAdminAnalytics = async () => {
  const response = await api.get('/admin/analytics');
  return response.data;
};

export const fetchAdminUsers = async () => {
  const response = await api.get('/admin/users');
  return response.data;
};

export const updateUserRole = async (userId, role) => {
  const response = await api.put(`/admin/users/${userId}/role`, { role });
  return response.data;
};

export const deleteUser = async (userId) => {
  const response = await api.delete(`/admin/users/${userId}`);
  return response.data;
};

export const createQuiz = async (quizData) => {
  const response = await api.post('/admin/quizzes', quizData);
  return response.data;
};

export const deleteQuiz = async (quizId) => {
  const response = await api.delete(`/admin/quizzes/${quizId}`);
  return response.data;
};

export const addQuestion = async (questionData) => {
  const response = await api.post('/admin/questions', questionData);
  return response.data;
};

export const createCategory = async (categoryData) => {
  const response = await api.post('/admin/categories', categoryData);
  return response.data;
};

export const createDailyFact = async (factData) => {
  const response = await api.post('/admin/daily-facts', factData);
  return response.data;
};

export const createDailyChallenge = async (challengeData) => {
  const response = await api.post('/admin/daily-challenges', challengeData);
  return response.data;
};
