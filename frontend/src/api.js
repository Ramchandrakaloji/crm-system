import axios from 'axios';

const BASE = 'http://localhost:5000/api';

export const getDashboard = () => axios.get(`${BASE}/dashboard`);
export const getCustomers = () => axios.get(`${BASE}/customers`);
export const getOrders = () => axios.get(`${BASE}/orders`);
export const getOrder = (id) => axios.get(`${BASE}/orders/${id}`);
export const askAI = (query, context) => axios.post(`${BASE}/ai/respond`, { query, context });
export const triggerWorkflow = (data) => axios.post(`${BASE}/workflow/trigger`, data);
export const getWorkflowLog = () => axios.get(`${BASE}/workflow/log`);
export const runAgent = (customer_id) => axios.post(`${BASE}/agent/run`, { customer_id });
export const runAgentAll = () => axios.post(`${BASE}/agent/run-all`);
export const getAgentLog = () => axios.get(`${BASE}/agent/log`);
