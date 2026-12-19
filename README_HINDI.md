# TN GLORY BOT — Android Studio project

Yeh Android Studio source project hai, ready-made compiled APK nahi.

## Demo access

- Demo key: `demo` (case-insensitive)
- Demo unlock works locally without a license server.
- Demo mode is for testing only; it is not a secure production license.

## Features
- Screenshot-inspired purple/gold authorization screen
- Server-side license verification endpoint
- One-installation-per-license activation example
- Guild/member glory dashboard
- Member UID and manually recorded glory
- Total glory calculation
- Local storage on the phone

## Zaroori limitations
1. Is project mein live Free Fire/Garena API integration nahi hai.
2. Glory values user manually record karta hai; app game ke andar glory add nahi karta.
3. Real license validation ke liye apna HTTPS server deploy karna aur app ka URL configure karna hoga.
4. Demo key `demo` local testing ke liye hai. License server sample in-memory activation store use karta hai. Public production use se pehle persistent database, rate limiting, admin controls, backups aur HTTPS hosting add karein.
5. Kisi third-party APK ka private code, key, backend ya protection copy/bypass nahi kiya gaya.

## Android app build
1. Android Studio install karein.
2. `TN_Glory_Bot_Project` folder open karein.
3. Gradle sync hone dein.
4. `app/build.gradle` mein `LICENSE_API_BASE_URL` ko apne deployed HTTPS server URL se replace karein.
5. Build > Build Bundle(s) / APK(s) > Build APK(s).
6. APK output aam taur par `app/build/outputs/apk/debug/app-debug.apk` mein milega.

## License server setup
Node.js 18+ required.

```bash
cd license-server
npm install
LICENSE_KEYS="TN-DEMO-001,TN-USER-002" npm start
```

Production mein server ko HTTPS domain par host karein. Android app `POST /api/license/verify` bhejti hai:

```json
{"key":"TN-DEMO-001","deviceId":"installation-uuid"}
```

Successful response:

```json
{"valid":true,"message":"License authorized."}
```

**Important:** `LICENSE_KEYS` sirf server par rakhein; APK ke andar kabhi hardcode na karein.
