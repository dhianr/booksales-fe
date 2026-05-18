import { API } from "../_api"

export const getTransactions = async () => {
  const token = localStorage.getItem('accessToken');
  console.log("Token yang dikirim:", token); // Cek token
  
  const response = await API.get("/transactions", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
}


export const createTransaction = async (data) => {
  try {
    const response = await API.post("/transactions", data, {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem('accessToken')}`
      }
    })
    return response.data
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const showTransaction = async (id) => {
  const response = await API.get(`/transactions/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
    },
  });
  return response.data;
}

export const deleteTransaction = async (id) => {
  const response = await API.delete(`/transactions/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('accessToken')}`
    }
  });
  return response.data;
}
