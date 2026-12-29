import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000",
  baseURL: "https://amazon-api-deploy-j8l2.onrender.com/",
});

export { axiosInstance };
 