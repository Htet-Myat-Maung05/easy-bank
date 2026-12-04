import { BASE_API_URL, ENV } from '@env';
import { APP_NAME, AppEnvironment, DEFAULT_ENV } from '../constants';

export interface AppConfig {
  appName: string;
  env: AppEnvironment;
  baseApiUrl: string;
}

function normalizeEnv(rawEnv?: string): AppEnvironment {
  if (rawEnv === 'DEV' || rawEnv === 'UAT' || rawEnv === 'PROD') {
    return rawEnv;
  }
  return DEFAULT_ENV;
}

export function initializeAppConfig(): AppConfig {
  return {
    appName: APP_NAME,
    env: normalizeEnv(ENV),
    baseApiUrl: BASE_API_URL || '',
  };
}
