const API_BASE_URL = "http://localhost:55697/api";

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/auth/login`,
  REGISTER: `${API_BASE_URL}/auth/register`,
  ELDER_SELFIE_UPLOAD: `${API_BASE_URL}/upload-selfie`,
  CAREGIVER_DASHBOARD: `${API_BASE_URL}/caregiver/dashboard`,
  GENERATE_LINK: `${API_BASE_URL}/link/generate`,
  ACCEPT_LINK: `${API_BASE_URL}/link/accept`,
  ME: `${API_BASE_URL}/auth/me`,
  ELDER_REPORT: `${API_BASE_URL}/elder/report`,
};
