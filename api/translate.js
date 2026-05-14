// Vercel Serverless Function
// 프론트엔드에서 받은 번역 요청을 Anthropic API로 중계
// API 키는 Vercel 환경변수에 저장되어 브라우저로 노출되지 않음

export default async function handler(req, res) {
  // CORS는 같은 도메인이라 필요 없음. 다른 도메인에서 부르려면 추가.
  
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ 
      error: 'ANTHROPIC_API_KEY 환경변수가 Vercel에 설정되지 않았습니다.' 
    });
  }
  
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify(req.body),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      // Anthropic의 에러를 그대로 전달
      return res.status(response.status).json(data);
    }
    
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ 
      error: 'Anthropic API 호출 실패: ' + e.message 
    });
  }
}
