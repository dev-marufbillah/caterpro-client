import type { Metadata,Viewport } from 'next';
import {MotionConfig} from 'framer-motion';
import './globals.css';
import {Toaster} from 'sonner';
import {SiteFrame} from '@/components/SiteFrame';
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||'https://caterpro-client-five.vercel.app';
export const metadata:Metadata={
  metadataBase:new URL(siteUrl),
  title:{default:'CaterPro — Events, beautifully served',template:'%s | CaterPro'},
  description:'Thoughtful catering, clearly planned. Explore real partner menus, book an event and follow every detail with CaterPro.',
  openGraph:{title:'CaterPro — Events, beautifully served',description:'Thoughtful catering, clearly planned.',type:'website',url:siteUrl},
};
export const viewport:Viewport={themeColor:'#122b24'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><MotionConfig reducedMotion="user"><SiteFrame>{children}</SiteFrame><Toaster position="top-right" richColors/></MotionConfig></body></html>}
