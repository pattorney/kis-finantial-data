// import client from "@/lib/db"
// import { useAuthStateStore } from "@/store/authState";

// const date = new Date();
// const date30DaysAgo = new Date();
// date30DaysAgo.setDate(date.getDate() - 30);
// const ISOdate = date.toISOString().split("T")[0];
// const ISOdate30DaysAgo = date30DaysAgo.toISOString().split("T")[0];

// const getStockInfo = useCallback(async () => {
//     const stockInfoDaily = await fetch("api/stock-info/daily", {
//       method: "POST",
//       body: JSON.stringify({ key: accessToken }),
//     })
//       .then((res) => res.json())
//     setStockInfo(stockInfoDaily);
//     return stockInfoDaily;
//   }, []);

// const query = 'SELECT * FROM daily_stock_data WHERE stck_bsop_date <= $1 and stck_bsop_date >= $2';
//     const queryResult = await client.query(query, [ISOdate, ISOdate30DaysAgo]);
//     console.log("query result : ", queryResult);

// queryResult
// [{
//     id: '7b05ac6d-ad91-48c3-b94e-01a4086dddbf',
//     stck_code: '005930',
//     acml_prtt_rate: '1.00',
//     acml_vol: '37962880',
//     flng_cls_code: '00',
//     frgn_ntby_qty: '-7461438',
//     hts_frgn_ehrt: '52.10',
//     prdy_ctrt: '-3.64',
//     prdy_vrss: -2000,
//     prdy_vrss_sign: 5,
//     prdy_vrss_vol_rate: '27.34',
//     stck_bsop_date: 2024-11-11T15:00:00.000Z,
//     stck_clpr: 53000,
//     stck_hgpr: 54600,
//     stck_lwpr: 53000,
//     stck_oprc: 54600,
//     created_at: 2024-11-20T04:42:59.242Z
// }]

const maData = (stckPrArray, period) => {
    const maDataList = [];
    for (let i=0; i<=(stckPrArray.length-period); i++) {
        let sum = 0;
        for (let j=0; j<period; j++) {
            sum += stckPrArray[i+j];
            maDataList.push(sum / 5);
        };        
    };

    return maDataList;
}

export default maData;