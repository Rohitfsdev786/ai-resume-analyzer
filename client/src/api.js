import axios from 'axios';

let ownerId = localStorage.getItem('ownerId');
if (!ownerId) {
  ownerId = crypto.randomUUID();
  localStorage.setItem('ownerId', ownerId);
}

export default axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'x-owner-id': ownerId },
});
