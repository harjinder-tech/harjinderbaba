# PB29 Live Ticker — GitHub + Vercel ਸੈੱਟਅੱਪ

## 1. GitHub ਵਿੱਚ ਫਾਈਲਾਂ ਦੀ ਸਹੀ ਤਰਤੀਬ
ਇਹ ਸਾਰਾ ਪ੍ਰੋਜੈਕਟ Repository ਦੇ root ਵਿੱਚ upload ਕਰੋ। `pb29-live-ticker` ਨਾਮ ਦਾ folder ਅੰਦਰ ਨਾ ਬਣਾਓ; ਉਸ folder ਦੇ ਅੰਦਰਲੀਆਂ ਚੀਜ਼ਾਂ ਸਿੱਧੀਆਂ repository ਦੇ ਮੁੱਖ ਪੰਨੇ ਉੱਤੇ ਹੋਣ।

```text
(repository root)
├── api/
│   ├── lib/
│   │   └── common.js
│   ├── login.js
│   ├── logout.js
│   ├── me.js
│   ├── share.js
│   └── shares.js
├── public/
│   ├── admin.html
│   ├── control.html
│   └── index.html
├── .env.example
├── .gitignore
├── package.json
├── vercel.json
└── README-PUNJABI.md
```

**Upload order (ਸੌਖੀ ਤਰਤੀਬ):**
1. ਪਹਿਲਾਂ `package.json` ਅਤੇ `vercel.json`
2. ਫਿਰ `api` folder — ਇਸ ਦੇ ਅੰਦਰ `lib/common.js` ਸਮੇਤ ਸਾਰੀਆਂ API files
3. ਫਿਰ `public` folder — `admin.html`, `control.html`, `index.html`
4. ਫਿਰ `.gitignore` ਅਤੇ `.env.example`
5. ਅਖੀਰ `README-PUNJABI.md`

GitHub ਵਿੱਚ upload order ਤਕਨੀਕੀ ਤੌਰ 'ਤੇ ਲਾਜ਼ਮੀ ਨਹੀਂ; ਪਰ folder structure ਅਤੇ file names ਬਿਲਕੁਲ ਇਹੋ ਜਿਹੇ ਹੋਣੇ ਚਾਹੀਦੇ ਹਨ।

## 2. Upstash Redis ਬਣਾਓ
1. https://upstash.com/ ਖੋਲ੍ਹੋ ਅਤੇ account ਬਣਾਓ/login ਕਰੋ।
2. Redis database ਬਣਾਓ; region ਆਪਣੇ users ਦੇ ਨੇੜੇ ਚੁਣੋ।
3. Database ਦੇ REST page ਤੋਂ `UPSTASH_REDIS_REST_URL` ਅਤੇ `UPSTASH_REDIS_REST_TOKEN` ਲਵੋ।
4. ਇਹ values ਸਿਰਫ਼ Vercel Environment Variables ਵਿੱਚ ਪਾਓ, GitHub ਵਿੱਚ ਨਹੀਂ।

## 3. Vercel ਉੱਤੇ deploy ਕਰੋ
1. https://vercel.com/ ਖੋਲ੍ਹੋ ਅਤੇ GitHub ਨਾਲ login ਕਰੋ।
2. Add New → Project → ਆਪਣੀ GitHub repository Import ਕਰੋ।
3. Framework Preset: Other. Root Directory: `./` ਰੱਖੋ।
4. Deploy ਤੋਂ ਪਹਿਲਾਂ Project Settings → Environment Variables ਵਿੱਚ ਇਹ ਪੰਜ variables ਜੋੜੋ:
   - `ADMIN_USERNAME` — ਆਪਣਾ Admin ID (ਉਦਾਹਰਨ: `pb29master`)
   - `ADMIN_PASSWORD` — ਆਪਣਾ ਲੰਮਾ, unique password (ਘੱਟੋ-ਘੱਟ 16 ਅੱਖਰ ਸੁਝਾਏ ਜਾਂਦੇ ਹਨ)
   - `SESSION_SECRET` — ਵੱਖਰਾ random secret, ਘੱਟੋ-ਘੱਟ 32 ਅੱਖਰ
   - `UPSTASH_REDIS_REST_URL` — Upstash ਤੋਂ
   - `UPSTASH_REDIS_REST_TOKEN` — Upstash ਤੋਂ
5. Save ਕਰੋ, ਫਿਰ Deploy ਕਰੋ। Environment Variables ਬਦਲਣ ਤੋਂ ਬਾਅਦ Redeploy ਕਰਨਾ ਪੈਂਦਾ ਹੈ।

## 4. ਲਿੰਕ ਕਿੱਥੇ ਮਿਲਣਗੇ?
- Master Admin: `https://YOUR-PROJECT.vercel.app/admin.html`
- Operator Control: Admin dashboard ਤੋਂ ਬਣਿਆ ਵੱਖਰਾ link
- OBS/Vmix Display: Admin dashboard ਤੋਂ ਬਣਿਆ matching link

Admin ਵਿੱਚ Operator ਦਾ ਨਾਮ, ਫੋਨ, expiry (1/2/7/30/90 ਦਿਨ) ਭਰ ਕੇ CREATE ਕਰੋ। ਹਰ Operator ਦਾ ਆਪਣਾ ਵੱਖਰਾ ticker data ਹੋਵੇਗਾ। REVOKE ਕਰਨ ਨਾਲ ਉਸ token ਵਾਲੇ control ਅਤੇ display ਦੋਵੇਂ ਬੰਦ ਹੋ ਜਾਣਗੇ।

## 5. OBS ਵਿੱਚ ਲਗਾਉਣਾ
OBS → Sources → + → Browser → URL ਵਿੱਚ Admin ਤੋਂ ਮਿਲਿਆ **OBS/Vmix Display** link ਪਾਓ। Width 1920, Height 1080 (ਜਾਂ ਆਪਣੇ canvas ਮੁਤਾਬਕ) ਰੱਖੋ। Custom CSS ਖਾਲੀ ਛੱਡੋ। Background transparent ਹੈ।

## ਸੁਰੱਖਿਆ
- ਅਸਲੀ `.env` ਜਾਂ password/token ਕਦੇ GitHub ਉੱਤੇ upload ਨਾ ਕਰੋ।
- Admin password ਅਤੇ SESSION_SECRET ਕਿਸੇ ਨਾਲ ਸਾਂਝੇ ਨਾ ਕਰੋ।
- Operator link ਜਿਸ ਕੋਲ ਹੋਵੇਗਾ ਉਹ ticker control ਕਰ ਸਕਦਾ ਹੈ; ਲੋੜ ਮੁੱਕਣ 'ਤੇ Admin ਵਿੱਚੋਂ Revoke ਕਰੋ।
- Link expiry database TTL ਨਾਲ ਲਾਗੂ ਹੈ; expired/revoked token ਦੁਬਾਰਾ ਬਣਾਇਆ ਨਹੀਂ ਜਾਂਦਾ।
- ਇਹ setup Upstash Redis ਉੱਤੇ data ਰੱਖਦਾ ਹੈ; local browser storage ਉੱਤੇ ਨਿਰਭਰ ਨਹੀਂ।
