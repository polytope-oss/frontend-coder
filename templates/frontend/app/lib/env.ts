/**
 * Environment variable validation and logging
 *
 * Validates required environment variables on app startup.
 * Logs all configured variables (with optional redaction for sensitive values).
 * Fails fast if required variables are missing or invalid.
 */

interface EnvVar {
  key: string;
  required?: boolean;
  redact?: boolean;
  validate?: (value: string) => boolean;
  description?: string;
}

const ENV_VARS: EnvVar[] = [
  {
    key: 'VITE_API_BASE_URL',
    required: false,
    redact: false,
    description: 'Base URL for API requests',
  },
  // Add more environment variables here as needed
  // {
  //   key: 'VITE_AUTH_TOKEN',
  //   required: true,
  //   redact: true,
  //   description: 'Authentication token',
  // },
];

export function validateEnv() {
  const errors: string[] = [];

  console.log('🔧 Environment Configuration:');

  for (const envVar of ENV_VARS) {
    const value = import.meta.env[envVar.key];

    if (envVar.required && !value) {
      errors.push(`Missing required environment variable: ${envVar.key}`);
      continue;
    }

    if (value && envVar.validate && !envVar.validate(value)) {
      errors.push(`Invalid value for environment variable: ${envVar.key}`);
      continue;
    }

    const displayValue = envVar.redact ? '<REDACTED>' : value || '<not set>';
    const description = envVar.description ? ` (${envVar.description})` : '';
    console.log(`  ${envVar.key} = '${displayValue}'${description}`);
  }

  if (errors.length > 0) {
    console.error('\n❌ Environment validation failed:');
    errors.forEach(error => console.error(`  - ${error}`));
    throw new Error('Environment validation failed. See console for details.');
  }

  console.log('✅ Environment validation passed\n');
}

// Export typed environment variables for use throughout the app
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL as string | undefined,
  // Add more typed exports here as you add environment variables
};
