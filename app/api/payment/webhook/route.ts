import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabase } from '@/lib/supabase';

const MIDTRANS_SERVER_KEY = process.env.MIDTRANS_SERVER_KEY || '';

/**
 * Verify Midtrans notification signature
 */
function verifySignature(orderId: string, statusCode: string, grossAmount: string, serverKey: string): string {
  const input = orderId + statusCode + grossAmount + serverKey;
  return crypto.createHash('sha512').update(input).digest('hex');
}

export async function POST(request: NextRequest) {
  try {
    const notification = await request.json();

    const {
      order_id,
      transaction_status,
      fraud_status,
      status_code,
      gross_amount,
      signature_key,
      payment_type,
    } = notification;

    console.log('Midtrans webhook received:', {
      order_id,
      transaction_status,
      payment_type,
    });

    // Verify signature
    const expectedSignature = verifySignature(
      order_id,
      status_code,
      gross_amount,
      MIDTRANS_SERVER_KEY
    );

    if (signature_key !== expectedSignature) {
      console.error('Invalid signature');
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 403 }
      );
    }

    // Determine transaction status
    let transactionStatus = 'pending';

    if (transaction_status === 'capture') {
      if (fraud_status === 'accept') {
        transactionStatus = 'success';
      }
    } else if (transaction_status === 'settlement') {
      transactionStatus = 'success';
    } else if (
      transaction_status === 'cancel' ||
      transaction_status === 'deny' ||
      transaction_status === 'expire'
    ) {
      transactionStatus = 'failed';
    } else if (transaction_status === 'pending') {
      transactionStatus = 'pending';
    }

    // Update transaction in database
    const { data, error } = await supabase
      .from('transactions')
      .update({
        status: transactionStatus,
        payment_method: payment_type,
        updated_at: new Date().toISOString(),
      })
      .eq('midtrans_order_id', order_id)
      .select();

    if (error) {
      console.error('Database update error:', error);
      // Don't return error to Midtrans - we'll handle it internally
    }

    console.log('Transaction updated:', { order_id, status: transactionStatus });

    // Return success response to Midtrans
    return NextResponse.json({
      success: true,
      message: 'Notification processed successfully',
    });
  } catch (error: any) {
    console.error('Webhook processing error:', error);
    return NextResponse.json(
      { error: 'Failed to process webhook' },
      { status: 500 }
    );
  }
}

// Also handle GET for testing
export async function GET(request: NextRequest) {
  return NextResponse.json({
    message: 'Midtrans webhook endpoint is active',
    timestamp: new Date().toISOString(),
  });
}
