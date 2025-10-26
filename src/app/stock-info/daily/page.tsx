"use client"

import { useAuthStateStore } from "@/store/authState";
import { useState, useEffect } from "react";
import maData from "@/lib/ma-data";
import ChartCandle from "@/components/chart-candle";

export default function Page() {
  const { accessToken } = useAuthStateStore();
  const [stockInfo, setStockInfo] = useState({ output: []});  // 초기값 설정 필요(에러 방지)
  const [ma5, setMa5] = useState([]);
  const getStockInfoDaily = async (accessToken) => {
    await fetch('api/stock-info/daily', {
      method: 'POST',
      body: JSON.stringify({ accessToken: accessToken })
    })
      .then(res => res.json())
      .then(result => {
        setStockInfo(result);
        const priceList = result.output.map((dayData)=>{dayData.stck_clpr});
        setMa5(maData(priceList, 5));
      });
      console.log("stockInfo by getStockInfoDaily:", stockInfo);
    return;
  };

  useEffect(() => {
    getStockInfoDaily(accessToken);
  }, []);

  return (                                                // 변수 대신 state 를 props 로 전달 (ma5 가 외부 요인에 의해 변화되는 값이므로)
    <div>
      <ChartCandle stockInfo={stockInfo} ma5={ma5}/>
    </div>
  );
}