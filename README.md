# 💱 Currency Converter App with Expo

A beautiful, real-time currency converter mobile app built with React Native and Expo, with integrated Google AdMob monetization.

## 🚀 Features

- **Real-time Exchange Rates**: Fetches live exchange rates via ExchangeRate API
- **12+ Currencies**: USD, EUR, GBP, JPY, AUD, CAD, CHF, CNY, INR, MXN, BRL, ZAR
- **Swap Functionality**: Quickly swap between currencies
- **Google AdMob Integration**: 
  - Banner ads at the bottom of the screen
  - Interstitial ads (full-screen ads between conversions)
  - Ready for rewarded video ads (bonus feature)
- **Beautiful UI**: Modern Material Design interface
- **Fast & Responsive**: Smooth animations and quick conversions
- **Cross-platform**: Works on iOS, Android, and Web

## 💰 Monetization Setup

### Google AdMob Setup (Step-by-Step)

1. **Create a Google AdMob Account**
   - Go to [Google AdMob](https://admob.google.com)
   - Sign in with your Google account
   - Click "Get started"

2. **Register Your App**
   - In AdMob, click "Apps" → "Add app"
   - Select "Android" or "iOS"
   - Follow the setup wizard

3. **Create Ad Units**
   - After registering, create ad units:
     - **Banner Ad Unit**: For bottom banner ads
     - **Interstitial Ad Unit**: For full-screen ads
   - Each ad unit gets a unique ID like: `ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy`

4. **Add IDs to Project**
   - Open `app.js` and find these lines:
     ```javascript
     const ADMOB_BANNER_ID = 'ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy';
     const ADMOB_INTERSTITIAL_ID = 'ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy';
     ```
   - Replace with your actual Ad Unit IDs from AdMob

5. **Configure Android Bundle ID** (optional for testing)
   - In `app.json`, update: `"package": "com.yourname.currencyconverter"`

## 🛠️ Installation & Setup

### Prerequisites
- Node.js v18+ and npm v9+
- Expo CLI (or use `npx expo`)
- Git

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/currency-converter.git
   cd currency-converter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device/emulator**
   - **Android**: Press `a` or run `npm run android`
   - **iOS**: Press `i` or run `npm run ios` (macOS only)
   - **Web**: Press `w` or run `npm run web`

## 📱 Testing with Expo Go

1. Download **Expo Go** from App Store or Google Play
2. Run `npm start`
3. Scan the QR code with Expo Go
4. Test on your phone immediately

## 🚀 Building for Release

### For Android (APK/AAB)

```bash
# Using Expo
eas build --platform android --non-interactive

# Or locally (requires Android SDK)
npx react-native-scripts build-android
```

### For iOS (IPA)

```bash
# Using Expo (macOS required)
eas build --platform ios --non-interactive

# Or locally (requires Xcode)
npm run ios
```

### For Web

```bash
npm run web
# Build for production:
npx expo export --platform web
```

## 🌐 GitHub Deployment

### Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Currency Converter with AdMob"

# Add remote and push
git remote add origin https://github.com/yourusername/currency-converter.git
git branch -M main
git push -u origin main
```

### GitHub Pages (for Web Build)

1. Enable GitHub Pages in repo settings
2. Set source to `gh-pages` branch
3. Build and deploy:
   ```bash
   npm run web
   # Then use a tool like gh-pages to publish
   ```

## 📊 Monitoring Ad Revenue

1. Log into [Google AdMob Dashboard](https://admob.google.com)
2. View real-time earnings, impressions, and CTR
3. Set up payment methods for monthly payouts

## 🔧 Customization

### Add More Currencies
In `app.js`, update the `currencies` array:
```javascript
const currencies = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'INR', 'MXN', 'BRL', 'ZAR', 'SGD', 'HKD'];
```

### Change Colors
Update the primary color `#1e88e5` throughout the styles:
```javascript
color: '#1e88e5',  // Change this to your brand color
```

### Adjust Ad Frequency
Modify the probability in `convertCurrency()`:
```javascript
if (Math.random() > 0.65) {  // Shows ads 35% of the time
  showInterstitialAd();
}
```

## 📦 Project Structure

```
currency-converter/
├── app.js                 # Main app component
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── .env.example          # AdMob IDs template
├── assets/               # App icons and images
└── README.md             # This file
```

## 🛡️ Security Notes

- **Never commit real AdMob IDs** in version control
- Use `.env.example` as a template for team members
- Keep sensitive keys in `.env` (add to `.gitignore`)
- Test ads with test Ad Unit IDs first

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev)
- [React Native Google Mobile Ads](https://github.com/react-native-google-mobile-ads/react-native-google-mobile-ads)
- [ExchangeRate API](https://www.exchangerate-api.com)
- [Google AdMob Best Practices](https://support.google.com/admob/answer/6128877)

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first.

## 📄 License

MIT License - feel free to use this project for personal or commercial projects.

## 💡 Tips for Success

1. **Test on Real Devices**: Ads work best on actual phones
2. **Optimize Ad Placement**: Don't overwhelm users with ads
3. **Track Analytics**: Monitor which currencies are most used
4. **Update Regularly**: Keep dependencies current
5. **Engage Users**: Add features like favorites or conversion history

## 🤖 Next Steps

1. Create GitHub account and repository
2. Set up Google AdMob account
3. Configure Ad Unit IDs
4. Build and test the app
5. Submit to App Stores
6. Monitor earnings in AdMob dashboard

---

**Happy converting! 💰** If you have any questions, check the resources above or file an issue on GitHub.
