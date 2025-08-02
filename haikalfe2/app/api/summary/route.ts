import { query } from '@/app/lib/db'
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const sql = `
      SELECT a.product_id, a.product_name, c.owner_name 
      FROM products a 
      LEFT JOIN products_owners b ON a.product_id = b.products_id
      LEFT JOIN owners c ON c.id = b.owners_id
    `;
    const results = await query(sql);
    return NextResponse.json(results);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch summary data' },
      { status: 500 }
    );
  }
}