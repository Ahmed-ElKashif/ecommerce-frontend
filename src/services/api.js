// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // Points perfectly to your Express routes
  headers: {
    //getting api

    "Content-Type": "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5YzdiNzdiY2VkN2JlM2M4ODdhZGZiMSIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc3NDY5OTQyMiwiZXhwIjoxNzc0Nzg1ODIyfQ.9z5NFb4xIgwU3SLGqi1CTmReonpgHYiZiaCuFk1hVDA",
  },
});

export default api;
