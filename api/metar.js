// Vercel 서버리스 함수: 브라우저가 아니라 서버에서 항공기상 데이터를 대신 받아와서 돌려줍니다.
// (aviationweather.gov가 브라우저 직접 요청은 CORS로 막아서, 이 중계가 필요합니다.)
export default async function handler(req, res) {
  try {
    const r = await fetch('https://aviationweather.gov/api/data/metar?ids=RKSI&format=json');
    if (!r.ok) { res.status(502).json({ error: 'upstream_error' }); return; }
    const data = await r.json();
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate=60');
    res.status(200).json(data);
  } catch (e) {
    res.status(502).json({ error: String(e && e.message ? e.message : e) });
  }
}
