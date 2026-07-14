import API from "./api";

// Create Donation
export const createDonation = (data) =>
  API.post("/donations", data);

// Logged-in User Donations
export const getMyDonations = () =>
  API.get("/donations");

// Admin - All Donations
export const getAllDonations = () =>
  API.get("/donations/all");

// Delete Donation
export const deleteDonation = (id) =>
  API.delete(`/donations/${id}`);