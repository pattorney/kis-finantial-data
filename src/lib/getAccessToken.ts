let accessToken = null;

const fetchAccessToken = async () => {    
    await fetch('/api/auth')
        .then(res => res.json())
        .then((key) => {
            console.log('key: ', key);
            document.cookie = `KIS_access_token=${key.access_token}`;
            accessToken = key.access_token;
        })    
}

const readAccessTokenInCookie = () => {
    const cookie = document.cookie;
    const keyCookie = cookie.split(';').find((cookie) => cookie.includes('KIS_access_token'));
    if (keyCookie) {
        accessToken = keyCookie.split('=')[1];
    }
}

export const getAccessToken = () => {
    readAccessTokenInCookie();
    if (!accessToken) {
        fetchAccessToken();
    }
    return accessToken;
}
