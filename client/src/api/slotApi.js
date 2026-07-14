import API from "./api";

export const getTempleSlots = (templeId) => {
  return API.get(`/slots/temple/${templeId}`);
};

export const createSlot = (slotData) => {
  return API.post("/slots", slotData);
};

export const deleteSlot = (slotId) => {
  return API.delete(`/slots/${slotId}`);
};