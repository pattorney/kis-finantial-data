'use client'

import { useAuthStateStore } from "@/store/authState";
import { getAccessToken } from "@/lib/getAccessToken";
import { useRouter } from "next/navigation";

export default function Home() {
  const { accessToken, setAccessToken } = useAuthStateStore();
  const router = useRouter();
  
  const login = () => {
    setAccessToken(getAccessToken());    
  }
    
  return (
    <div className="flex flex-col justify-center items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
        <div>{accessToken}</div>
        <button onClick={()=>login()}>로그인</button>
        <button onClick={()=>router.push("/stock-info/daily")}>삼성전자일별주가</button>
    </div>    
  );
}
