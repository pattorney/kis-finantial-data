// 주식 현재가 일자별
import { fetchKIS } from "@/lib/fetchKIS";
import client from "@/lib/client";

const AUTH_PATH = '/uapi/domestic-stock/v1/quotations/inquire-daily-price'
const APP_KEY = process.env.APP_KEY;
const APP_SECRET = process.env.APP_SECRET;

//CRUD: Create(POST), Read(GET), Update(PUT, PATCH), Delete(DEL)

export async function POST(req: Request) {
     /*
    const query = 'Select * from daily_stock_data';
    const queryResult = await client.query(query);
    console.log('query result: ', queryResult);
    */
    const date = new Date();
    //const dateTS = parseInt(date.getTime()/1000);
    const dateTS = date.getTime();

    let date30DaysAgo = new Date(dateTS - 60*60*24*30*1000);
    //date30DaysAgo = parseInt(date30DaysAgo.getTime());
    console.log('date: ', date);
    console.log('date30ago: ', date30DaysAgo)
    //return;
    //숙제: date30daysago를 영업일수 30일 이전으로 만들기
    const query = 'Select * from daily_stock_data where stck_bsop_date <= $1 and stck_bsop_date >= $2';
    const queryResult = await client.query(query, [date, date30DaysAgo]);
    console.log('query result.length: ', queryResult.rows.length);
    if( queryResult.rows.length == 30 )
    {
        console.log('data exists on db:', queryResult.rows)
        return queryResult.rows;
    }
   
    const body = await req.json();
    const key = body.key;               // key 는 "access_token"
    const headers = {
        authorization: `Bearer ${key}`,
        appkey: APP_KEY,
        appsecret: APP_SECRET,
        tr_id: 'FHKST01010400',
    };
    console.log('headers:', headers)
    const reqBody = {
    };
    const searchParams = new URLSearchParams();
    searchParams.set('FID_COND_MRKT_DIV_CODE', 'J');
    searchParams.set('FID_INPUT_ISCD', '005930');
    searchParams.set('FID_PERIOD_DIV_CODE', 'D');
    searchParams.set('FID_ORG_ADJ_PRC', '0');    
    const stockInfo = await fetchKIS(AUTH_PATH, 'GET', headers, reqBody, searchParams, key);
    console.log('stock daily info: ', stockInfo);
    const output = stockInfo.output;
    
    for await (const dayInfo of output) {
        try {
            const query = `
    INSERT INTO daily_stock_data (
    stck_code,
        acml_prtt_rate,
        acml_vol,
        flng_cls_code,
        frgn_ntby_qty,
        hts_frgn_ehrt,
        prdy_ctrt,
        prdy_vrss,
        prdy_vrss_sign,
        prdy_vrss_vol_rate,
        stck_bsop_date,
        stck_clpr,
        stck_hgpr,
        stck_lwpr,
        stck_oprc
    ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15
    )
`;
const res = await client.query(query, [
    '005930',
    dayInfo.acml_prtt_rate,
    dayInfo.acml_vol,
    dayInfo.flng_cls_code,
    dayInfo.frgn_ntby_qty,
    dayInfo.hts_frgn_ehrt,
    dayInfo.prdy_ctrt,
    dayInfo.prdy_vrss,
    dayInfo.prdy_vrss_sign,
    dayInfo.prdy_vrss_vol_rate,
    dayInfo.stck_bsop_date,
    dayInfo.stck_clpr,
    dayInfo.stck_hgpr,
    dayInfo.stck_lwpr,
    dayInfo.stck_oprc
]);
            
            //console.log('res: ', res)
            
        } catch (error) {
            console.log('error', error)
        }
    }
    
    return new Response(JSON.stringify(stockInfo))
}