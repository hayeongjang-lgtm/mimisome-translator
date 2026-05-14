# MIMISOME Translator

미미썸의원 한국어→다국어 이벤트 번역기 (영어/일본어/대만어/중국어/태국어/베트남어)

## 배포

배포는 Vercel에서 자동으로 됩니다. GitHub에 푸시하면 5분 안에 라이브 반영됩니다.

## 환경변수 (Vercel 대시보드에서 설정)

- `ANTHROPIC_API_KEY` — Anthropic Console에서 발급받은 API 키

## 로컬 실행 (선택)

```bash
npm install
npm run dev
```

## 파일 구조

- `src/App.jsx` — 메인 React 앱 (UI + 번역 로직)
- `api/translate.js` — Vercel Serverless Function (API 키 보호용 백엔드)
- `package.json` — 의존성
- `vite.config.js` — 빌드 설정
