import axios from "axios";

const API = axios.create({
  baseURL: "https://hiring-assignment.wobot.ai/api/v1",
  headers: {
    Authorization: "Bearer 4ApVMIn5sTxeW7GQ5VWeWiy",
  },
});

export const fetchCameras = () => API.get("/fetch/cameras");

export const updateCameraStatus = (data) =>
  API.post("/update/camera/status", data);
