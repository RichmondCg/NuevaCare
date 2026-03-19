import axios from "axios";

const axiosKit = axios.create({
  baseURL: "http://localhost:5001/api",
  headers: {
    "Content-Type": "application/json",
  },
});

axiosKit.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("clinic_admin_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosKit.interceptors.response.use(
  (response) => {
    // Return just the bare data! So clean and minimal for components.
    return response.data;
  },
  (error) => {
    const status = error.response ? error.response.status : null;
    const errorMsg = error.response?.data?.error || error.response?.data?.message || "An error occurred";
    
    if (status === 401) {
      console.warn("Unauthorized! Token invalid.");
      // Automatically log out user if unauthorized 
      localStorage.removeItem("clinic_admin_token");
      localStorage.removeItem("token");
      window.location.href = "/";
    } else if (status === 500) {
      console.error("Server error. Please try again later.");
      alert("Server error. Please try again later.");
    } else if (error.request && !error.response) {
      console.error("Network error.");
      alert("Network error. Please check your connection.");
    } else {
      console.error(errorMsg);
    }

    // Resolve with null so components don't crash and require ZERO try/catch
    return Promise.resolve(null);
  },
);

export default axiosKit;
