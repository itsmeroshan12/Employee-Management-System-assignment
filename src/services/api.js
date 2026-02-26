import axios from "axios";

const API_URL =
  "https://backend.jotish.in/backend_dev/gettabledata.php";

export const getEmployees = async () => {
  try {
    // Try with form-encoded data (URL encoded)
    const params = new URLSearchParams();
    params.append("username", "test");
    params.append("password", "123456");

    const response = await axios.post(API_URL, params, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.error("API Error Details:", {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      url: error.config?.url,
      method: error.config?.method,
    });

    throw new Error(
      error.response?.data?.ErrorDescription ||
        error.message ||
        "Failed to fetch employees"
    );
  }
};