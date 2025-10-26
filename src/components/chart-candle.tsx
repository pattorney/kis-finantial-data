"use client";

import Chart from "react-apexcharts";
import { useEffect, useState } from "react";

export default function ChartCandle({ stockInfo, ma5 }) {
  const [state, setState] = useState({
    series: [
      {
        name: "line",
        type: "line",
        data: [],
      },
      {
        name: "candle",
        type: "candlestick",
        data: [],
      },
    ],
    options: {
      chart: {
        type: "candlestick",
        height: 350,
      },
      title: {
        text: "CandleStick Chart",
        align: "left",
      },
      xaxis: {
        type: "date",
      },
      yaxis: {
        tooltip: {
          enabled: true,
        },
      },
    },
  });

  
  useEffect(() => {
    const candles = stockInfo.output.map((dayData) => {
        return {
          x: dayData.stck_bsop_date,
          y: [
            dayData.stck_oprc,
            dayData.stck_hgpr,
            dayData.stck_lwpr,
            dayData.stck_clpr,
          ],
        };
    });
    const candleData = candles.reverse();
    
    // const newState = JSON.parse(JSON.stringify(state));
    // newState.series[0].data = maArray;
    // newState.series[1].data = candleData;
    // setState(newState);
  }, []);

  return (
    <div>
      <div id="chart">
        <Chart
          options={state.options}
          series={state.series}
          type="candlestick"
          height={350}
        />
      </div>
      <div id="html-dist"></div>
    </div>
  );
}
