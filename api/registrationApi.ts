import { APIRequestContext } from '@playwright/test';

export interface RegistrationPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  zip: string;
  password: string;
  confirmPassword: string;
}

const API_BASE_URL =
  process.env.API_BASE_URL || 'https://qa-test-web-app.vercel.app/api';

export class APIHelpers {
  constructor(private request: APIRequestContext) {}

  async registerUser(userData: RegistrationPayload) {
    const response = await this.request.post(
      `${API_BASE_URL}/register`,
      { data: userData }
    );

    if (!response.ok()) {
      throw new Error(`Register API failed: ${response.status()}`);
    }

    return await response.json();
  }
}
