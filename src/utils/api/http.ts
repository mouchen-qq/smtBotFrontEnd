import axios, { AxiosRequestHeaders } from "axios";
import { getAuthCredentials } from "../auth";
import { ROUTES } from "../routes";
import Cookies from "js-cookie";
import { redirect } from "next/navigation";
import { AUTH_TOKEN } from "../constants";


const http = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL, 
  timeout: 3000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json"
  },
});
 
// request
http.interceptors.request.use(
  (config) => {
    const locale = Cookies.get("NEXT_LOCALE") || "en";
    const { token } = getAuthCredentials();
    
    config.headers = config.headers as AxiosRequestHeaders;
    config.headers["Accept-Language"] = locale;
    if (!config.headers.Authorization && token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// response
http.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (
      error.response && 
      (error.response.status === 401 || error.response.status === 403 || error.response.data.message === "Unauthenticated.")
    ) {
       Cookies.remove(AUTH_TOKEN);
       redirect(ROUTES.LOGIN);
    }
    return Promise.reject(error);
  }
);

export default http;
