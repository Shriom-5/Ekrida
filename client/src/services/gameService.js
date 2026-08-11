import api from './api';

export const fetchKBCQuestions = async () => {
  const response = await api.get('/games/kbc');
  return response.data;
};

export const submitKBCGame = async (gameData) => {
  const response = await api.post('/games/kbc/submit', gameData);
  return response.data;
};

export const fetchMentalAbility = async (category) => {
  const response = await api.get('/games/mental-ability', { params: { category } });
  return response.data;
};

export const fetchCrossword = async () => {
  const response = await api.get('/games/crossword');
  return response.data;
};

export const fetchMemoryGame = async () => {
  const response = await api.get('/games/memory');
  return response.data;
};

export const fetchDragDrop = async () => {
  const response = await api.get('/games/drag-drop');
  return response.data;
};

export const submitGameResult = async (resultData) => {
  const response = await api.post('/games/submit-game', resultData);
  return response.data;
};
