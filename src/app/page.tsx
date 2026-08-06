'use client';
import {authService} from "@/lib/auth0"
import  { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  useEffect(()=> {
    if(!authService.isAuthenticated()){
      router.push('login');
    }
  },[])

  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white  sm:items-start">
        
      </main>
    </div>
  );
}
