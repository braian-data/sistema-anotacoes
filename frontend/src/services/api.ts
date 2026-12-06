
const API_URL = 'http://localhost:8000'

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
) {
  const token = sessionStorage.getItem('access_token')

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
      ...options.headers,
    },
  })

  // Lê a resposta como texto
  const texto = await response.text()

  // Só converte para JSON se existir conteúdo
  const data = texto ? JSON.parse(texto) : null

  if (!response.ok) {
    throw new Error(data?.detail || 'Erro na requisição')
  }

  return data
}
