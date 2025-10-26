// 주식 현재가 일자별
import { fetchKIS } from "@/lib/fetchKIS";
const AUTH_PATH = '/uapi/domestic-stock/v1/quotations/inquire-daily-price'
const APP_KEY = process.env.APP_KEY;
const APP_SECRET = process.env.APP_SECRET;

//CRUD: Create(POST), Read(GET), Update(PUT, PATCH), Delete(DEL)

export async function POST(req: Request) {  // 유저 생성(가입)

    return new Response(JSON.stringify({}))
}

export async function GET(req: Request) {  // 유저 정보 받아오기

    return new Response(JSON.stringify({}))
}

export async function PUT(req: Request) {  // 유저 정보 수정하기

    return new Response(JSON.stringify({}))
}

export async function DEL(req: Request) {  // 유저 삭제(탈퇴)

    return new Response(JSON.stringify({}))
}