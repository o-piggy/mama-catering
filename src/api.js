// API Client untuk Mama Catering Backend
// Ketika migrasi ke Supabase, cukup ganti file ini saja.

const API_BASE = 'http://localhost:3001/api';

async function fetchApi(url, options = {}) {
  try {
    const res = await fetch(`${API_BASE}${url}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: res.statusText }));
      throw new Error(err.error || 'API Error');
    }
    return await res.json();
  } catch (err) {
    console.error(`[API] ${options.method || 'GET'} ${url} failed:`, err.message);
    throw err;
  }
}

// ==================== MENUS ====================

export async function getMenus() {
  return fetchApi('/menus');
}

export async function createMenu(menuData) {
  return fetchApi('/menus', {
    method: 'POST',
    body: JSON.stringify(menuData),
  });
}

export async function updateMenu(id, data) {
  return fetchApi(`/menus/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteMenu(id) {
  return fetchApi(`/menus/${id}`, { method: 'DELETE' });
}

// ==================== ORDERS ====================

export async function getOrders() {
  return fetchApi('/orders');
}

export async function createOrder(orderData) {
  return fetchApi('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  });
}

export async function updateOrderStatus(id, status) {
  return fetchApi(`/orders/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ status }),
  });
}

// ==================== RICEBOX ====================

export async function getRiceboxOptions() {
  return fetchApi('/ricebox');
}

export async function createRiceboxOption(data) {
  return fetchApi('/ricebox', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateRiceboxOption(id, data) {
  return fetchApi(`/ricebox/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteRiceboxOption(id) {
  return fetchApi(`/ricebox/${id}`, { method: 'DELETE' });
}
