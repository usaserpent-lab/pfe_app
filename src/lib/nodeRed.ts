import axios from 'axios';

// Get the saved Node-RED URL from localStorage or use a default
const getBaseUrl = () => {
  return localStorage.getItem('nodeRedUrl') || 'http://127.0.0.1:1880';
};

export const nodeRedApi = {
  // Updated to match your Node-RED: GET /tech?id=...
  getTechProfile: async (uid: string) => {
    try {
      const response = await axios.get(`${getBaseUrl()}/tech`, { 
        params: { id: uid },
        timeout: 5000 
      });
      return response.data;
    } catch (error: any) {
      console.error('Tech API Error:', error);
      if (error.code === 'ERR_NETWORK') {
        throw new Error("BLOCK: Browser blocked HTTP request. Check CORS or HTTPS settings.");
      }
      throw error;
    }
  },

  // Updated to match your Node-RED: GET /ranking
  getRanking: async () => {
    try {
      const response = await axios.get(`${getBaseUrl()}/ranking`);
      return response.data;
    } catch (error) {
      console.error('Ranking API Error:', error);
      return [];
    }
  },

  // GET /machine (kept for compatibility)
  getMachineState: async () => {
    try {
      const response = await axios.get(`${getBaseUrl()}/machine`);
      return response.data;
    } catch (error) {
      console.error('Machine API Error:', error);
      return { state: "OFFLINE" };
    }
  },

  // NEW: GET /state -> returns { machine, tech }
  getSystemState: async () => {
    try {
      const response = await axios.get(`${getBaseUrl()}/state`);
      return response.data;
    } catch (error) {
      console.error('System State API Error:', error);
      return { machine: "OFFLINE", tech: "NONE" };
    }
  }
};
