'use client';
import { createAuthClient } from 'better-auth/react';
const authBaseURL=process.env.NEXT_PUBLIC_AUTH_URL||(process.env.NODE_ENV==='development'?'http://localhost:5000':undefined);
export const authClient=createAuthClient({...(authBaseURL?{baseURL:authBaseURL}:{}),fetchOptions:{credentials:'include'}});
export async function currentUser(){
  try{ const result:any=await authClient.getSession(); const user=result?.data?.user||result?.user; return user||null; }catch{return null;}
}
