# TN GLORY BOT APK build (GitHub Actions)

Is workspace mein Android SDK/compiler installed nahi hai. Isliye project ke saath GitHub Actions workflow diya gaya hai jo GitHub ke hosted runner par APK compile kar sakta hai.

## Steps
1. GitHub par sign in karke ek **new private repository** banayein, jaise `tn-glory-bot`.
2. Is ZIP ke andar ke saare files/folders repository ke root mein upload karein. `.github/workflows/build-apk.yml` bhi upload hona chahiye.
3. Repository ke **Actions** tab mein jaayein.
4. `Build TN GLORY BOT APK` workflow select karein, phir **Run workflow** dabayein.
5. Build successful hone par workflow run ke neeche **Artifacts** mein `TN-GLORY-BOT-debug-apk` milega. Use download karke ZIP extract karein; usmein `app-debug.apk` hoga.

## Notes
- Demo access key `demo` app mein local testing ke liye configured hai.
- APK debug build hogi, Play Store release-signed APK nahi.
- Guild data abhi manually entered/local hai; official live Garena data feed integrated nahi hai.
- Workflow build fail ho to GitHub Actions ke error log ka screenshot bhejein.
