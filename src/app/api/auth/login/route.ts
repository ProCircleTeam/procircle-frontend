/* eslint-disable @typescript-eslint/no-explicit-any */
// app/api/auth/login/route.ts
import { NextResponse } from 'next/server';
import axiosInstance from '@/lib/http';

export async function POST(request: Request) {
  try {
    const { identifier, password } = await request.json();
    
    const response = await axiosInstance.post("/auth/signin", {
      identifier,
      password,
    });

    const token = response.data.data.token;

    const nextResponse = NextResponse.json({ 
      success: true, 
      user: response.data.data,
      token 
    });

    nextResponse.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });

    return nextResponse;
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.response?.data?.message || 'Authentication failed' },
      { status: 401 }
    );
  }
}