export const API=(process.env.NEXT_PUBLIC_API_URL||(process.env.NODE_ENV==='development'?'http://localhost:5000/api':'/api')).replace(/\/$/,'');
const AUTH=(process.env.NEXT_PUBLIC_AUTH_URL||(process.env.NODE_ENV==='development'?'http://localhost:5000':(typeof window!=='undefined'?window.location.origin:''))).replace(/\/$/,'');
let cachedToken:string|null=null,tokenFetchedAt=0;
async function bearerToken(){
  if(typeof window==='undefined')return null;
  if(cachedToken&&Date.now()-tokenFetchedAt<3*60*1000)return cachedToken;
  try{const r=await fetch(`${AUTH}/api/auth/token`,{credentials:'include',cache:'no-store'});if(!r.ok)return null;const j=await r.json();cachedToken=j.token||null;tokenFetchedAt=Date.now();return cachedToken}catch{return null}
}
export async function authorizedFetch(path:string,options:RequestInit={}){
  const token=await bearerToken();
  return fetch(`${API}${path}`,{...options,credentials:'include',headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{ }),...(options.headers||{})},cache:'no-store'});
}
export async function request<T=any>(path:string,options:RequestInit={}):Promise<T>{
  const res=await authorizedFetch(path,options);
  const data=await res.json().catch(()=>({message:'Unexpected server response'}));
  if(!res.ok)throw new Error(data.message||`Request failed (${res.status})`);
  return data;
}
export function clearAuthToken(){cachedToken=null;tokenFetchedAt=0;}
