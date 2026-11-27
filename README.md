# SauceNAO Search

A lightweight and privacy-friendly Chrome extension that adds a **right-click image search option for SauceNAO**, allowing users to quickly perform reverse image searches directly from any webpage.

Designed with simplicity, internationalization, and Manifest V3 compatibility in mind.

---

## Features

### Reverse Image Search via Context Menu

Search any publicly accessible image without leaving the current page.

Simply:

1. Right-click an image.
2. Select **Search with SauceNAO**.
3. A new browser tab opens with the search results on SauceNAO.

### Multi-Language Support

The extension includes a custom internationalization system that allows users to choose their preferred language independently from the browser language.

Supported languages:

- 🇺🇸 English
- 🇩🇪 German (Deutsch)
- 🇪🇸 Spanish (Español)
- 🌐 Automatic detection

### Dynamic Language Switching

Language changes are applied immediately without requiring:

- Browser restart
- Extension reload
- Manual refresh

Even the context menu updates automatically after changing the language.

### Modern User Interface

- Clean and minimal popup UI
- Light mode support
- Dark mode support
- Responsive layout using system fonts

### Manifest V3 Ready

Built using the latest Chrome Extension standards:

- Service Worker background script
- Modern ES Modules
- Chrome Storage API
- Context Menu API

---

## Installation

### From Source

Clone the repository:

```bash
git clone https://github.com/yourusername/saucenao-search.git
```

Open Chrome:

```text
chrome://extensions
```

Then:

1. Enable **Developer Mode**
2. Click **Load unpacked**
3. Select the project directory

The extension will be installed locally.

---

## Permissions

| Permission | Purpose |
|------------|----------|
| `contextMenus` | Adds the right-click image search option |
| `storage` | Stores the user's language preference |

---

## How It Works

When a user selects **Search with SauceNAO**:

1. The extension reads the image URL.
2. The URL is validated.
3. A SauceNAO search URL is generated.
4. A new browser tab is opened automatically.

Generated search format:

```text
https://saucenao.com/search.php?url=<IMAGE_URL>
```

---

## Limitations

SauceNAO only supports publicly accessible image URLs.

The extension cannot process images loaded through:

```text
data:
blob:
file:
```

Images must be available through:

```text
http://
https://
```

---

## Privacy

This extension:

- Does not collect analytics
- Does not track users
- Does not store browsing history
- Does not transmit personal data

The only data stored locally is the user's selected language preference.

---

## Browser Compatibility

| Browser | Status |
|----------|----------|
| Google Chrome | ✅ Supported |
| Microsoft Edge | ✅ Supported |
| Brave | ✅ Supported |
| Opera | ✅ Supported |
| Other Chromium-based browsers | ✅ Expected to work |

---

## Development

### Requirements

- Chromium-based browser
- Manifest V3 support

### Local Testing

After making code changes:

1. Open `chrome://extensions`
2. Click **Reload**
3. Test the extension on any webpage containing public image URLs

---

## Contributing

Contributions, issue reports, and feature requests are welcome.

Feel free to open an issue or submit a pull request.
