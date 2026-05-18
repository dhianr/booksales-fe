import { API } from "../_api";

export const getContacts = async () => {
  const response = await API.get("/contacts", {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
    },
  });
  return response.data;
};

export const deleteContact = async (id) => {
  const response = await API.delete(`/contacts/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
    },
  });
  return response.data;
};