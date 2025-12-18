
// frontend/common/auth.js

const API_BASE = "http://localhost:5000/api";

async function postJSON(url, data, token) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify(data)
  });
  return res.json();
}

async function getJSON(url, token) {
  const res = await fetch(url, {
    method: 'GET',
    headers: { 
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    }
  });
  return res.json();
}
