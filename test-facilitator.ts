import { Account, Ed25519PrivateKey, Aptos, AptosConfig, Network } from '@aptos-labs/ts-sdk';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

async function testFacilitator() {
  try {
    console.log('Testing facilitator endpoint...\n');
    
    // Create an account
    const privateKey = new Ed25519PrivateKey(process.env.DEMO_PRIVATE_KEY!);
    const account = Account.fromPrivateKey({ privateKey });
    
    console.log('Sender Address:', account.accountAddress.toString());
    console.log('Recipient Address:', process.env.PAYMENT_RECIPIENT_ADDRESS);
    
    // Create a simple transfer transaction
    const config = new AptosConfig({ network: Network.TESTNET });
    const aptos = new Aptos(config);
    
    const transaction = await aptos.transaction.build.simple({
      sender: account.accountAddress,
      data: {
        function: "0x1::aptos_account::transfer",
        functionArguments: [process.env.PAYMENT_RECIPIENT_ADDRESS!, 1000000]
      }
    });
    
    console.log('\nTransaction built successfully');
    
    // Sign the transaction
    const senderAuthenticator = aptos.transaction.sign({
      signer: account,
      transaction
    });
    
    console.log('Transaction signed successfully');
    
    // BCS encode
    const transactionBytes = transaction.bcsToBytes();
    const signatureBytes = senderAuthenticator.bcsToBytes();
    
    console.log('Transaction bytes:', transactionBytes.length);
    console.log('Signature bytes:', signatureBytes.length);
    
    // Base64 encode
    const transactionBase64 = Buffer.from(transactionBytes).toString('base64');
    const signatureBase64 = Buffer.from(signatureBytes).toString('base64');
    
    console.log('\nSending to facilitator...');
    
    // Send to facilitator
    const response = await fetch(process.env.FACILITATOR_URL!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        transaction: transactionBase64,
        signature: signatureBase64,
        network: 'testnet'
      })
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));
    
    const responseText = await response.text();
    console.log('Response text:', responseText);
    
    if (response.ok) {
      const data = JSON.parse(responseText);
      console.log('\n✅ Facilitator working!');
      console.log('Transaction Hash:', data.transactionHash);
      console.log('Explorer:', `https://explorer.aptoslabs.com/txn/${data.transactionHash}?network=testnet`);
    } else {
      console.log('\n❌ Facilitator error');
    }
    
  } catch (error: any) {
    console.error('\n❌ ERROR:', error.message);
    console.error('Full error:', error);
  }
}

testFacilitator();

