import * as dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

// Validate required environment variables
const requiredEnvVars = [
  'PAYMENT_RECIPIENT_ADDRESS',
  'FACILITATOR_URL',
  'DEMO_PRIVATE_KEY',
  'DEMO_ADDRESS'
];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.warn(`Warning: ${envVar} is not set in .env.local`);
  }
}

