import { EMAIL_REGEX, PASSWORD_MIN_LENGTH } from '../../constants';
import { AuthServiceError, LoginRequest, LoginResponse } from '../types';

export interface AuthService {
  login(payload: LoginRequest): Promise<LoginResponse>;
  logout(): Promise<void>;
}

const MOCK_LATENCY_MS = 400;

export class MockAuthService implements AuthService {
  async login(payload: LoginRequest): Promise<LoginResponse> {
    const email = payload.email.trim();
    const password = payload.password;

    await new Promise<void>(resolve => setTimeout(resolve, MOCK_LATENCY_MS));

    if (!EMAIL_REGEX.test(email) || password.length < PASSWORD_MIN_LENGTH) {
      throw new AuthServiceError('INVALID_CREDENTIALS', 'Invalid email or password');
    }

    return {
      user: {
        id: 'mock-user-1',
        email,
        fullName: 'EBMB User',
      },
      sessionId: `mock-session-${Date.now()}`,
      expiresAt: new Date(Date.now() + 3600 * 1000).toISOString(),
    };
  }

  async logout(): Promise<void> {
    await new Promise<void>(resolve => setTimeout(resolve, 100));
  }
}

export const authService: AuthService = new MockAuthService();
