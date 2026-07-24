import api from '../api'

export async function requestPasswordReset(email) {
  const response = await api.post('/auth/forgot-password', {
    email: email.trim().toLowerCase(),
  })
  return response.data
}

export async function resetPassword(token, password, confirmPassword) {
  const response = await api.post(
    `/auth/reset-password/${encodeURIComponent(token)}`,
    { password, confirmPassword },
  )
  return response.data
}
