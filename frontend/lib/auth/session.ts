export async function getJWTToken(): Promise<string> {
  // TODO: Integrate with Better Auth
  // For now, return token from localStorage for testing
  if (typeof window !== 'undefined') {
    return localStorage.getItem('jwt_token') || '';
  }
  return '';
}

export async function redirectToLogin() {
  if (typeof window !== 'undefined') {
    window.location.href = '/login';
  }
}

export async function signOut() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('jwt_token');
    window.location.href = '/login';
  }
}
