export async function apiFetch(path, options = {}) {
  const response = await fetch(path, {
    credentials: 'include',
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {})
    }
  });

  const raw = await response.text();
  let data = null;

  if (raw) {
    try {
      data = JSON.parse(raw);
    } catch {
      data = raw;
    }
  }

  if (!response.ok) {
    const message = data && typeof data === 'object' && data.message
      ? data.message
      : typeof data === 'string' && data.trim()
        ? data
        : `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return data;
}

export const authApi = {
  login: (email, password) => apiFetch('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  }),
  logout: () => apiFetch('/api/auth/logout', { method: 'POST' }),
  register: (payload) => apiFetch('/api/register', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  me: () => apiFetch('/api/auth/me')
};

export const adminApi = {
  login: (email, password) => apiFetch('/api/admin/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  }),
  customers: (query = '') => {
    const search = query ? `?q=${encodeURIComponent(query)}` : '';
    return apiFetch(`/api/admin/customers${search}`);
  },
  deleteCustomer: (id) => apiFetch(`/api/admin/customers/${id}`, { method: 'DELETE' })
};

export const accountApi = {
  listByCustomer: (customerId) => apiFetch(`/api/accounts/customer/${customerId}`),
  current: () => apiFetch('/api/accounts/current'),
  byNumber: (accountNumber) => apiFetch(`/api/accounts/by-number/${accountNumber}`),
  create: (payload) => apiFetch('/api/accounts', {
    method: 'POST',
    body: JSON.stringify(payload)
  }),
  close: (id) => apiFetch(`/api/accounts/${id}/close`, { method: 'POST' }),
  freeze: (id) => apiFetch(`/api/accounts/${id}/freeze`, { method: 'POST' })
};

export const transactionApi = {
  byAccount: (accountId) => apiFetch(`/api/transactions/account/${accountId}`),
  transfer: (fromAccountId, toAccountId, amount) => apiFetch(
    `/api/transactions/transfer/${fromAccountId}/${toAccountId}`,
    {
      method: 'POST',
      body: JSON.stringify({ amount })
    }
  )
};

// Simple API wrapper for new pages
export const api = {
  get: (url) => {
    return fetch(url, {
      credentials: 'include',
      headers: {
        'Accept': 'application/json'
      }
    });
  },
  post: (url, body) => {
    return fetch(url, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(body)
    });
  },
  put: (url, body) => {
    return fetch(url, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(body)
    });
  }
};

export function formatMoney(value) {
  const amount = Number(value || 0);
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2
  }).format(amount);
}

export function formatDateTime(value) {
  if (!value) return 'N/A';
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short'
  }).format(new Date(value));
}
