# 🌸 Flowies - Digital Love Language

Send beautiful, personalized digital bouquets with heartfelt messages to your loved ones.

## 🚀 Quick Deploy

### Option 1: Vercel (Recommended - 2 minutes)

1. Go to [vercel.com](https://vercel.com) and sign up (free)
2. Click "Add New" → "Project"
3. Drag and drop the entire `flowies-app` folder
4. Click "Deploy"
5. Done! Get your live URL

### Option 2: Local Testing

1. Open `index.html` in your browser
2. That's it! (Pure HTML/CSS/JS - no build needed)

---

## ✨ Features

✅ **7 Beautiful Watercolor Flowers** - Choose 5 to create your bouquet
✅ **3 Arrangement Styles** - Normal, Heart shape, Random scatter
✅ **Botanical Stem Base** - Realistic bouquet presentation
✅ **50-60 Word Messages** - Perfect length for heartfelt notes
✅ **Easy Sharing** - WhatsApp, SMS, Email with one click
✅ **Instant Reveal** - Recipients see bouquet + letter immediately
✅ **Fully Responsive** - Works perfectly on mobile, tablet, desktop
✅ **Accessible** - WCAG 2.1 AA compliant with screen reader support
✅ **No Login Required** - Frictionless experience

---

## 📱 User Flow

### For Senders:
1. **Homepage** → Click "MAKE YOUR BOUQUET"
2. **Select Flowers** → Pick 5 from 7 options (counter shows progress)
3. **Preview** → See bouquet, click "SHUFFLE" to cycle arrangements
4. **Write Message** → Add recipient name + 50-60 word message
5. **Share** → Copy link or share via WhatsApp/SMS/Email

### For Recipients:
1. **Click Link** → See "You've received a bouquet from [Name]"
2. **Open Gift** → Click to reveal
3. **View** → See bouquet + message together
4. **Create Own** → Button to make their own bouquet

---

## 🎨 Design

- **Font**: VT323 (pixelated/retro)
- **Colors**: 
  - Background: #F5F5DC (cream)
  - Buttons: Black
  - Accents: Pink (#E91E63)
- **Mobile-First**: Optimized for 375px, scales up to desktop
- **Animations**: Smooth transitions, flower reveals, shuffle effects

---

## 🛠️ Technical Details

### Built With:
- Pure HTML5/CSS3/JavaScript
- No frameworks or build tools
- Google Fonts (VT323)
- LocalStorage for data persistence

### File Structure:
```
flowies-app/
├── index.html              # Main app
├── public/
│   ├── css/
│   │   └── style.css       # All styles
│   ├── js/
│   │   └── app.js          # All functionality
│   ├── flowers/            # 7 flower PNGs
│   │   ├── 1.png
│   │   ├── 2.png
│   │   ├── ...
│   │   └── 7.png
│   └── assets/
│       ├── logo.svg        # Flowies logo
│       └── stemm.png       # Botanical stem
```

### Browser Support:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## ♿ Accessibility Features

✅ **Keyboard Navigation** - Full keyboard support for all interactions
✅ **Screen Reader Support** - ARIA labels and live regions
✅ **Focus Indicators** - Clear visual focus states
✅ **Semantic HTML** - Proper heading hierarchy and landmarks
✅ **Alt Text** - All images have appropriate descriptions
✅ **Color Contrast** - WCAG AA compliant
✅ **Reduced Motion** - Respects prefers-reduced-motion
✅ **Responsive Text** - Scales with browser zoom

---

## 🔧 Customization

### Change Colors:
Edit `:root` variables in `public/css/style.css`:
```css
:root {
    --cream: #F5F5DC;    /* Background */
    --black: #000000;    /* Buttons */
    --pink: #E91E63;     /* Accents */
}
```

### Add More Flowers:
1. Add PNG to `/public/flowers/` (name it `8.png`, `9.png`, etc.)
2. Update HTML in `index.html` (add flower-option div)
3. Increase selection limit in JavaScript if desired

### Change Message Limit:
Edit `updateWordCount()` in `public/js/app.js`:
```javascript
if (words > 60) { // Change 60 to your limit
```

---

## 📊 How It Works

### Data Storage:
- Bouquets stored in browser localStorage
- Each bouquet gets unique ID (timestamp + random)
- Data includes: flowers, arrangement, message, names

### Link Generation:
- Format: `https://yoursite.com?bouquet=[ID]`
- ID used to retrieve data from localStorage
- Works on same device/browser (limitation of MVP)

### For Production:
To make links work across devices, you'll need:
1. Backend database (Firebase, Supabase, MongoDB)
2. API to store/retrieve bouquets
3. Update `generateBouquet()` and `loadBouquet()` functions

---

## 🚨 Known Limitations (MVP)

❌ **Links work only on same browser** - Uses localStorage, not server
❌ **Data clears if browser cache cleared**
❌ **No analytics** - Can't track if recipient opened
❌ **No expiration** - Links don't expire
❌ **Limited to 7 flowers** - Easy to expand
❌ **No image uploads** - Flowers are pre-designed only

---

## 🎯 Future Enhancements

- [ ] Backend database for cross-device links
- [ ] User accounts for saving bouquets
- [ ] More flower options (roses, tulips, sunflowers)
- [ ] Custom flower drawing tool
- [ ] Animation options (falling petals, sparkles)
- [ ] Music/sound effects
- [ ] Video message attachments
- [ ] Scheduled sending
- [ ] Analytics (track opens)
- [ ] Gallery to save received bouquets

---

## 🐛 Troubleshooting

**Q: Flowers not showing up?**
A: Check that all 7 flower PNGs are in `/public/flowers/` folder

**Q: Link doesn't work when shared?**
A: MVP uses localStorage - links only work on same browser. See "For Production" section.

**Q: Shuffle button does nothing?**
A: Make sure you selected exactly 5 flowers first

**Q: Word counter shows warning?**
A: Message is over 60 words - edit to reduce length

**Q: Mobile layout broken?**
A: Ensure viewport meta tag is present in HTML

---

## 📞 Support

Created by [@prod.tdy](https://instagram.com/prod.tdy)

For issues or suggestions, reach out on Instagram!

---

## 📄 License

Free to use for personal projects.
Please credit [@prod.tdy](https://instagram.com/prod.tdy) if sharing publicly.

---

**Made with 💕 using Flowies**
*Digital love language*

---

## 🎉 Ready to Launch!

1. Upload to Vercel
2. Share your URL
3. Watch people send love! 💐

**Deployed URL will be:** `https://your-project-name.vercel.app`
