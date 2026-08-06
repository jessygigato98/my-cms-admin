import { LoginResponse } from '../types/api';

export class AuthService {
  private baseURL = process.env.NEXT_PUBLIC_API_URL;

  async login(username: string, password: string): Promise<LoginResponse> {
    const response = await fetch(`${this.baseURL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.log('Login error:', errorData);
      throw new Error(errorData.title || "Login failed");
    }

    return response.json();
  }

  logout(): void {
    localStorage.removeItem("access_token");
    localStorage.removeItem("id_token");
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('access_token');
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  setToken(access_token: string): void {
    localStorage.setItem('access_token', access_token);
  }

  setIdToken(idToken: string): void {
    localStorage.setItem("id_token", idToken);
  }

  async invite(email: string) {
    const token = this.getToken();

    const response = await fetch(`${this.baseURL}/auth/invitations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        email,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || 'Failed to send invitation');
    }

    return response.json();
  }

  async register(
    invitationId: string,
    email: string,
    password: string,
    displayName?: string
  ) {
    const response = await fetch(
      `${this.baseURL}/auth/register`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          invitationId,
          email,
          password,
          displayName,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.log('Registration error:', errorData);
      throw new Error(errorData.title || 'Registration failed');
    }

    return response.json();
  }
}

export const authService = new AuthService();