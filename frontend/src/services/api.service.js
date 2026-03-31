import axios from 'axios';

const API_URL = 'http://localhost:8080/api/';

const authHeader = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.token) {
    return { Authorization: 'Bearer ' + user.token };
  } else {
    return {};
  }
}

// Add an Axios interceptor to automatically catch 401 errors
// and purge the invalid user token from localStorage.
axios.interceptors.response.use(
  response => response,
  error => {
    // Check if the request was to signin - don't redirect if signin fails
    const isAuthRequest = error.config && error.config.url && error.config.url.includes('/api/auth/');
    
    if (error.response && error.response.status === 401 && !isAuthRequest) {
      console.error("401 Unauthorized detected. Purging invalid token.");
      localStorage.removeItem("user");
      // Only redirect if we're not already on the login page
      if (window.location.pathname !== '/') {
        window.location.href = "/";
      }
    }
    return Promise.reject(error);
  }
);

export const getDestinations = () => {
  return axios.get(API_URL + 'destinations', { headers: authHeader() });
};

export const getPlaces = () => {
  return axios.get(API_URL + 'places', { headers: authHeader() });
};

export const createTrip = (tripData) => {
  return axios.post(API_URL + 'trips', tripData, { headers: authHeader() });
};

export const getTrips = () => {
  return axios.get(API_URL + 'trips', { headers: authHeader() });
};

export const getUserTrips = (userId) => {
  return axios.get(API_URL + 'trips/user/' + userId, { headers: authHeader() });
};
