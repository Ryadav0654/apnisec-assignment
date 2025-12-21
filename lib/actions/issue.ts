import apiClient from "../apiClient";

export const getIssues = async (type?: string) => {
  const res = await apiClient.get("/api/issues", {
    params: type ? { type } : {},
  });
  return res.data;
};

export const createIssue = async (data: {
  title: string;
  description: string;
  type: string;
}) => {
  const res = await apiClient.post("/api/issues", data);
  return res.data;
};

export const deleteIssue = async (id: string) => {
  const res = await apiClient.delete(`/api/issues/${id}`);
  return res.data;
};
