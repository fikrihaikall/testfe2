import { NextResponse } from 'next/server';

export async function POST() {
  const apiUrl = 'https://fakeapi.platzi.com/en/rest/auth-jwt/';
  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      email: 'john@mail.com',
      password: 'changeme',
    }),
  });

  const data = await response.json();
  return NextResponse.json(data);
}