import { NextRequest, NextResponse } from 'next/server';
import { Aptos, AptosConfig, Network } from '@aptos-labs/ts-sdk';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate request body
    if (!body.transaction || !body.signature) {
      return NextResponse.json(
        { error: 'Missing transaction or signature' },
        { status: 400 }
      );
    }

    // Determine network from request or use default
    const network = body.network || process.env.APTOS_NETWORK || 'testnet';
    
    // Map network string to Network enum
    let aptosNetwork: Network;
    switch (network) {
      case 'mainnet':
      case 'aptos-mainnet':
        aptosNetwork = Network.MAINNET;
        break;
      case 'testnet':
      case 'aptos-testnet':
        aptosNetwork = Network.TESTNET;
        break;
      case 'devnet':
      case 'aptos-devnet':
        aptosNetwork = Network.DEVNET;
        break;
      default:
        aptosNetwork = Network.TESTNET;
    }

    // Initialize Aptos client
    const config = new AptosConfig({ network: aptosNetwork });
    const aptos = new Aptos(config);

    // Decode transaction and signature from base64
    const transactionBytes = Buffer.from(body.transaction, 'base64');
    const signatureBytes = Buffer.from(body.signature, 'base64');

    console.log('[Facilitator] Submitting transaction to blockchain...');
    console.log('[Facilitator] Network:', aptosNetwork);
    console.log('[Facilitator] Transaction size:', transactionBytes.length, 'bytes');
    console.log('[Facilitator] Signature size:', signatureBytes.length, 'bytes');

    // Submit transaction to blockchain
    const pendingTransaction = await aptos.transaction.submit.simple({
      transaction: transactionBytes,
      senderAuthenticator: signatureBytes,
    });

    console.log('[Facilitator] Transaction submitted:', pendingTransaction.hash);

    // Wait for transaction to be confirmed
    const executedTransaction = await aptos.waitForTransaction({
      transactionHash: pendingTransaction.hash,
    });

    console.log('[Facilitator] Transaction confirmed:', executedTransaction.hash);
    console.log('[Facilitator] Success:', executedTransaction.success);

    return NextResponse.json({
      success: true,
      transactionHash: executedTransaction.hash,
      settled: executedTransaction.success,
      version: executedTransaction.version,
    });

  } catch (error: any) {
    console.error('[Facilitator] Error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Transaction submission failed',
        details: error.toString(),
      },
      { status: 500 }
    );
  }
}

