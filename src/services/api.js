import axios from 'axios';

// When in dev, Vite proxies /api to http://localhost:5000/api
// Or falls back to relative /api or custom VITE_API_URL
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Health check endpoint
 */
export const getHealthCheck = async () => {
  try {
    const startTime = performance.now();
    const response = await apiClient.get('/health');
    const latency = Math.round(performance.now() - startTime);

    return {
      success: true,
      data: response.data,
      latency
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data?.message || error.message || 'Backend connection failed',
      latency: null
    };
  }
};

/**
 * Submit contact message to POST /api/contact via Axios
 * @param {Object} formData - { name, email, subject, message }
 */
export const submitContactMessage = async (formData) => {
  try {
    const response = await apiClient.post('/contact', formData);
    return {
      success: true,
      data: response.data,
      message: response.data?.message || 'Message sent successfully!'
    };
  } catch (error) {
    // Check if error response has validation errors array
    const responseData = error.response?.data;
    let errorMessage = responseData?.message;

    if (!errorMessage) {
      if (error.code === 'ECONNABORTED') {
        errorMessage = 'The request timed out. Please try again.';
      } else if (!error.response) {
        errorMessage = 'Unable to reach the server. Please verify your connection or email directly at nayana.chaudhari.dev@example.com.';
      } else if (error.response?.status === 429) {
        errorMessage = 'Too many requests. Please wait a few minutes before submitting again.';
      } else {
        errorMessage = error.message || 'Failed to send message.';
      }
    }

    return {
      success: false,
      status: error.response?.status,
      message: errorMessage,
      errors: responseData?.errors || null
    };
  }
};

export default apiClient;
