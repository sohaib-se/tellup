import api from '@services/api';

export async function loginWithOtp(phone: string, otp: string) {
  return api.post('/auth/login', { phone, otp });
}
