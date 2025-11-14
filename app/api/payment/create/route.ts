import { NextRequest, NextResponse } from 'next/server';
import { createMidtransTransaction } from '@/lib/midtrans';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, productName, productId, paymentMethod, customerDetails } = body;

    // Validate input
    if (!amount || !productName || !productId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate unique order ID
    const orderId = `ORDER-${Date.now()}-${Math.random().toString(36).substring(7)}`;

    // Prepare transaction data for Midtrans
    const transactionData = {
      order_id: orderId,
      gross_amount: amount,
      customer_details: {
        first_name: customerDetails?.firstName || 'Customer',
        email: customerDetails?.email || 'customer@example.com',
        phone: customerDetails?.phone || '081234567890',
      },
      item_details: [
        {
          id: productId,
          price: amount,
          quantity: 1,
          name: productName,
        },
      ],
      payment_type: paymentMethod,
    };

    // Create transaction with Midtrans
    const snapResponse = await createMidtransTransaction(transactionData);

    // Return snap token to frontend
    return NextResponse.json({
      success: true,
      token: snapResponse.token,
      redirectUrl: snapResponse.redirect_url,
      orderId: orderId,
    });
  } catch (error: any) {
    console.error('Payment API error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create payment' },
      { status: 500 }
    );
  }
}
