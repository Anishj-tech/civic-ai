import axios from "axios";

// Create one Axios instance for the entire project
const api = axios.create({
  baseURL: "http://localhost:5000",
});

// Function to analyze an issue
export const analyzeIssue = async (description) => {
  const response = await api.post("/api/issues/analyze", {
    description,
  });

  return response.data;
};
