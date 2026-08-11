import api from './api';

export const fetchQuizzes = async (params) => {
  const response = await api.get('/quizzes', { params });
  return response.data;
};

export const fetchQuizById = async (id) => {
  const response = await api.get(`/quizzes/${id}`);
  return response.data;
};

export const startQuizSession = async (quizId) => {
  const response = await api.post('/quizzes/start', { quizId });
  return response.data;
};

export const submitQuizAttempt = async (attemptData) => {
  const response = await api.post('/quizzes/submit', attemptData);
  return response.data;
};

export const fetchQuizHistory = async () => {
  const response = await api.get('/quizzes/history');
  return response.data;
};
