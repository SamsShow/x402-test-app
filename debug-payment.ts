import { x402axios } from '@adipundir/aptos-x402';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function testPayment() {
  try {
    console.log('Testing payment to weather API...');
    console.log('Demo Private Key:', process.env.DEMO_PRIVATE_KEY?.substring(0, 10) + '...');
    console.log('Facilitator URL:', process.env.FACILITATOR_URL);
    
    const response = await x402axios({
      privateKey: process.env.DEMO_PRIVATE_KEY!,
      url: 'http://localhost:3001/api/premium/weather',
      method: 'GET'
    });

    console.log('\n✅ SUCCESS!');
    console.log('Data:', JSON.stringify(response.data, null, 2));
    console.log('Payment Info:', JSON.stringify(response.paymentInfo, null, 2));
  } catch (error: any) {
    console.error('\n❌ ERROR:', error.message);
    console.error('Full error:', error);
    
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

testPayment();

