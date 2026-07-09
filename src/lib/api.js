const API_URL = import.meta.env.VITE_API_URL

function getAdminToken() {
  return localStorage.getItem('admin_token')
}

async function parseJson(res) {
  const data = await res.json()

  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Request failed')
  }

  return data
}

export async function fetchProducts() {
  const res = await fetch(`${API_URL}/api/products`)
  const data = await parseJson(res)
  return data.products
}

export async function createCheckoutSession(payload) {
  const res = await fetch(`${API_URL}/api/checkout/create-session`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  return parseJson(res)
}