import { fetchKIS } from "@/lib/fetchKIS";
const AUTH_PATH = '/oauth2/tokenP'
const APP_KEY = process.env.APP_KEY;
const APP_SECRET = process.env.APP_SECRET;

export async function GET(req: Request) {
    const body = {
        grant_type: 'client_credentials',
        appkey: APP_KEY,
        appsecret: APP_SECRET,
    };
    const oauthKey = await fetchKIS(AUTH_PATH, 'POST', {}, body);
    console.log('oauthKey: ', oauthKey);
    return new Response(JSON.stringify(oauthKey))
}
