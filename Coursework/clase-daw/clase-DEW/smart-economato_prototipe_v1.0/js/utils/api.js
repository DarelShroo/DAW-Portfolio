import { TypeMethod } from '../enums/method.enum.js';

export async function api(method = TypeMethod.GET, endpoint, data = null) {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };

  if (data && method !== 'GET' && method !== 'HEAD') {
    options.body = JSON.stringify(data);
  }

  return fetch(`http://localhost:3000/${endpoint}`, options)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Error en la respuesta del servidor: ${response.status} ${response.statusText}`);
      }
      return response.json();
    })
    .catch(error => {
      console.error('Error en apiFetch:', error);
      throw error;
    });
}
