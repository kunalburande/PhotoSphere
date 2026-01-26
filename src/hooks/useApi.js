import { useState, useCallback } from 'react';
import api from '../utils/api';

/**
 * Custom hook for making API calls with loading and error handling
 * @param {string} url - The API endpoint
 * @param {object} options - Additional options
 * @returns {object} - { data, loading, error, refetch }
 */
export const useApi = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get(url, options);
      setData(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  // Fetch data on mount or when URL changes
  const refetch = useCallback(() => {
    fetchData();
  }, [fetchData]);

  return {
    data,
    loading,
    error,
    refetch,
    setData,
    setError
  };
};

/**
 * Custom hook for making POST/PUT/DELETE requests
 * @returns {object} - { execute, loading, error, data }
 */
export const useMutate = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const execute = useCallback(async (method, url, requestData = null) => {
    try {
      setLoading(true);
      setError(null);

      let response;
      if (method === 'get') {
        response = await api.get(url);
      } else if (method === 'post') {
        response = await api.post(url, requestData);
      } else if (method === 'put') {
        response = await api.put(url, requestData);
      } else if (method === 'delete') {
        response = await api.delete(url);
      } else {
        throw new Error(`Unsupported method: ${method}`);
      }

      setData(response.data);
      return { success: true, data: response.data };
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'An error occurred';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    execute,
    loading,
    error,
    data,
    setError,
    setData
  };
};

export default useApi;