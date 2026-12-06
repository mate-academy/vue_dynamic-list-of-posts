
const BASE_URL = 'https://mate.academy/students-api'

export function getData(url) {
  return fetch(`${BASE_URL}${url}`).then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }

    return response.json()
  })
}

export function getUserByEmail(email) {
  return getData(`/users?email=${encodeURIComponent(email)}`)
}

export function createData(url, data) {
  return fetch(`${BASE_URL}${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  }).then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }

    return response.json()
  })
}

export function updateData(url, data) {
  return fetch(`${BASE_URL}${url}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  }).then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }

    return response.json()
  })
}

export function deleteData(url) {
  return fetch(`${BASE_URL}${url}`, {
    method: 'DELETE',
  }).then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }
  })
}
