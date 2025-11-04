// PinealMind API connection
import axios from "axios";

export const PinealMindAPI = axios.create({
  baseURL: "http://localhost:5050/api", // or deployed URL later
  headers: {
    Authorization: `Bearer ${localStorage.getItem("pinealToken") || ""}`,
  },
});
