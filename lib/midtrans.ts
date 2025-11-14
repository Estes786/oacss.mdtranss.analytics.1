import axios from 'axios';

const MIDTRANS_CLIENT_KEY = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || '';
const MIDTRANS_SERVER_KEY = process.env.MIDTRANS_SERVER_KEY || '';
const IS_PRODUCTION = process.env.MIDTRANS_IS_PRODUCTION === 'true';

const SNAP_URL = IS_PRODUCTION
  ? 'https://app.midtrans.com/snap/v1'
  : 'https://app.sandbox.midtrans.com/snap/v1';

const API_URL = IS_PRODUCTION
  ? 'https://api.midtrans.com/v2'
  : 'https://api.sandbox.midtrans.com/v2';

export interface MidtransTransaction {
  order_id: string;
  gross_amount: number;
  customer_details: {
    first_name: string;
    email: string;
    phone: string;
  };
  item_details: Array<{
    id: string;
    price: number;
    quantity: number;
    name: string;
  }>;
  payment_type?: string;
}

export interface MidtransSnapResponse {
  token: string;
  redirect_url: string;
}

/**
 * Create Midtrans Snap transaction token
 */
export async function createMidtransTransaction(
  transaction: MidtransTransaction
): Promise<MidtransSnapResponse> {
  try {
    const response = await axios.post(
      `${SNAP_URL}/transactions`,
      transaction,
      {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Authorization: `Basic ${Buffer.from(MIDTRANS_SERVER_KEY + ':').toString('base64')}`,
        },
      }
    );

    return response.data;
  } catch (error: any) {
    console.error('Midtrans transaction error:', error.response?.data || error.message);
    throw new Error('Failed to create payment transaction');
  }
}

/**
 * Check transaction status
 */
export async function checkTransactionStatus(orderId: string): Promise<any> {
  try {
    const response = await axios.get(`${API_URL}/${orderId}/status`, {
      headers: {
        Accept: 'application/json',
        Authorization: `Basic ${Buffer.from(MIDTRANS_SERVER_KEY + ':').toString('base64')}`,
      },
    });

    return response.data;
  } catch (error: any) {
    console.error('Check status error:', error.response?.data || error.message);
    throw new Error('Failed to check transaction status');
  }
}

/**
 * Get Midtrans Snap script URL
 */
export function getSnapScriptUrl(): string {
  return IS_PRODUCTION
    ? 'https://app.midtrans.com/snap/snap.js'
    : 'https://app.sandbox.midtrans.com/snap/snap.js';
}

/**
 * Get client key for frontend
 */
export function getMidtransClientKey(): string {
  return MIDTRANS_CLIENT_KEY;
}

/**
 * Supported payment methods
 */
export const PAYMENT_METHODS = {
  GOPAY: 'gopay',
  SHOPEEPAY: 'shopeepay',
  DANA: 'dana',
  OVO: 'ovo',
  BCA_VA: 'bank_transfer',
  MANDIRI_VA: 'echannel',
  BNI_VA: 'bank_transfer',
  BRI_VA: 'bank_transfer',
  PERMATA_VA: 'bank_transfer',
  QRIS: 'qris',
  CREDIT_CARD: 'credit_card',
};
