const KIS_BASE_URL = process.env.KIS_BASE_URL;

export const fetchKIS = async (
    path: string,
    method: string,
    headers: null | HeadersInit,
    body: object,
    searchParams?: URLSearchParams,
    auth?
) => {
    let url = `${KIS_BASE_URL}${path}`;

    if (searchParams) {
        url += `?${searchParams.toString()}`
    }
    const options: RequestInit = {
        method: method
    }
    if (method !== 'GET') {
        options.body = JSON.stringify(body);
    }
    if (headers) {
        options.headers = headers;
    }
    console.log('url: ', url);
    console.log('options: ', options);
    
    const data = await fetch(url, options).then(res => res.json());
    
    return data;
}