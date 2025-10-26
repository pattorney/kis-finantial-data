// 주식 현재가 일자별
import { fetchKIS } from "@/lib/fetchKIS";
import client from "@/lib/client";

const AUTH_PATH = '/uapi/domestic-stock/v1/quotations/inquire-daily-price'
const APP_KEY = process.env.APP_KEY;
const APP_SECRET = process.env.APP_SECRET;

export async function POST(req: Request) {
// KIS 에서 stock-info-daily(삼성전자) 가져오기
    const body = await req.json();
    const accessToken = body.accessToken;
    const headers = {
        authorization: `Bearer ${accessToken}`,
        appkey: APP_KEY,
        appsecret: APP_SECRET,
        tr_id: 'FHKST01010400',
    };
    console.log('headers:', headers)
    const reqBody = {
    };
    const searchParams = new URLSearchParams();   // const searchParams = new SearchParams(): 가능? 장단점은?
    searchParams.set('FID_COND_MRKT_DIV_CODE', 'J');
    searchParams.set('FID_INPUT_ISCD', '005930');
    searchParams.set('FID_PERIOD_DIV_CODE', 'D');
    searchParams.set('FID_ORG_ADJ_PRC', '0');

    const stockInfo = await fetchKIS(AUTH_PATH, 'GET', headers, reqBody, searchParams, accessToken);
    console.log('stock daily info: ', stockInfo);
    
// 서버에서 가져온 데이터를 DB 에 저장 (const query 를 for 문 바깥으로 뺐음)
    const output = stockInfo.output;
    const query = `INSERT INTO daily_stock_data (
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
    )`;

    for await (const dayInfo of output) {
        try {            
            const res = await client.query(query, [
                '005930',
                dayInfo.acml_prtt_rate,    // 종목코드 외에는 모두 위의 const query 내에 직접 기입이 바람직?
                dayInfo.acml_vol,          // sql injection 에 취약하므로 위 방식이 바람직.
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
            console.log("daily data from DB :", res);            
        } catch (error) {
            console.log('error', error)
        }
    }

// 서버에서 가져온 데이터 반환
    return new Response(JSON.stringify(stockInfo))
}