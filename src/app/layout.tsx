import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={ title:'Paralect Intelligence',description:'Independent product and growth research portfolio for Paralect.',icons:{icon:'/brand/paralect-icon.png'} };
export default function Layout({children}:{children:React.ReactNode}) {
 return <html lang="en" data-theme="light" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('ai-perks-theme')==='dark'?'dark':'light'}catch(e){}"}}/>{children}</body></html>;
}