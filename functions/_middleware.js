export async function onRequest({request,env,next}) {
  const headers = {'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, noarchive','Referrer-Policy':'no-referrer'};
  const password = env.MEMBER_PASSWORD;
  if (!password || !/^[!-~]{20,128}$/.test(password)) {
    return new Response('Site not configured',{status:503, headers});
  }
  const actual = request.headers.get('Authorization') || '';
  const expected = 'Basic ' + btoa('vip:' + password);
  const encode = value => new TextEncoder().encode(value);
  if (actual.length !== expected.length || encode(actual).length !== expected.length ||
      !crypto.subtle.timingSafeEqual(encode(actual),encode(expected))) {
    return new Response('Members only',{status:401,headers:{...headers,'WWW-Authenticate':'Basic realm="VIP"'}});
  }
  const response = await next();
  const out = new Response(response.body,response);
  for(const [key,value] of Object.entries(headers)) out.headers.set(key,value);
  return out;
}
