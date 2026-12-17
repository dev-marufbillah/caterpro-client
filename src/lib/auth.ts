'use client';
import { createAuthClient } from 'better-auth/react';
export const authClient=createAuthClient({baseURL:process.env.NEXT_PUBLIC_AUTH_URL||'http://localhost:5000'});
export async function currentUser(){
  try{ const result:any=await authClient.getSession(); const user=result?.data?.user||result?.user; return user||null; }catch{return null;}
}
