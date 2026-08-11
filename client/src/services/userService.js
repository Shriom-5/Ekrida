import api from './api';

export const fetchUserProfile = async () => {
  const response = await api.get('/users/profile');
  return response.data;
};

export const updateUserProfile = async (profileData) => {
  const response = await api.put('/users/profile', profileData);
  return response.data;
};

export const uploadAvatarImage = async (formData) => {
  const response = await api.post('/users/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateUserPassword = async (passwords) => {
  const response = await api.put('/users/change-password', passwords);
  return response.data;
};

export const fetchAchievements = async () => {
  const response = await api.get('/users/achievements');
  return response.data;
};

export const fetchLeaderboard = async (params) => {
  const response = await api.get('/leaderboard', { params });
  return response.data;
};

export const fetchDailyFact = async () => {
  const response = await api.get('/daily/fact');
  return response.data;
};

export const fetchDailyChallenges = async () => {
  const response = await api.get('/daily/challenges');
  return response.data;
};

export const claimChallengeReward = async (challengeId) => {
  const response = await api.post('/daily/claim', { challengeId });
  return response.data;
};

export const fetchCertificates = async () => {
  const response = await api.get('/certificates');
  return response.data;
};

export const generateCertificate = async (certData) => {
  const response = await api.post('/certificates/generate', certData);
  return response.data;
};
