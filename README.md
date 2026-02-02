# WXT + React Side Panel Extension Template

A minimal, clean template for building Chrome browser extensions with side panel UI using WXT and React. Perfect for rapid development and reuse.

## Quick Start

### Prerequisites
- Node.js 18+
- pnpm (or npm/yarn)
- Chrome/Chromium browser

### Setup

1. **Clone and install:**
   ```bash
   git clone https://github.com/jonathan-kao/wxt-devcontainer-template.git
   pnpm install
   ```

2. **Start development server:**
   ```bash
   pnpm dev
   ```
   This starts the dev server at `http://localhost:3000` with hot reload enabled.

3. **Load extension in Chrome:**
   - Open `chrome://extensions/`
   - Enable "Developer mode" (toggle top right)
   - Click "Load unpacked"
   - Select the `.output/chrome-mv3-dev/` folder

4. **Start developing:**
   - Edit files in `entrypoints/sidepanel/`, `entrypoints/background.ts`, or `entrypoints/content.ts`
   - Changes rebuild automatically
   - Reload the extension in Chrome to see updates (click reload icon or press Alt+R)

## Development Workflow

**Hot Reload:** CSS and UI changes update instantly via HMR. For script changes, reload the extension manually.

**Build for Production:**
```bash
pnpm build
```
Output: `.output/chrome-mv3/` folder (ready to upload to Chrome Web Store)

**Other Commands:**
- `pnpm dev:firefox` - Build for Firefox
- `pnpm compile` - Type check without building
- `pnpm zip` - Create distribution ZIP

## Project Structure

```
├── entrypoints/
│   ├── background.ts        # Service worker (sets up side panel)
│   ├── content.ts           # Content script
│   └── sidepanel/           # Side panel UI
│       ├── App.tsx          # React component
│       ├── App.css          # Side panel styles
│       ├── main.tsx         # React entry
│       └── index.html       # Side panel HTML
├── public/
│   └── icon/                # Extension icons
├── assets/                  # Static assets
├── wxt.config.ts            # WXT configuration
├── tsconfig.json            # TypeScript config
└── package.json             # Dependencies
```

## Customization

1. **Rename the project:**
   - Update `name` and `description` in `package.json`
   - Update `name` in `wxt.config.ts` if needed

2. **Replace icons:**
   - Update files in `public/icon/` (16, 32, 48, 96, 128px)

3. **Modify side panel UI:**
   - Edit `entrypoints/sidepanel/App.tsx` (React component)
   - Edit `entrypoints/sidepanel/App.css` for styles

4. **Customize side panel behavior:**
   - Edit `entrypoints/background.ts` to configure when the panel opens
   - Use `chrome.sidePanel.setOptions()` for dynamic control

5. **Add content scripts or background logic:**
   - Edit `entrypoints/content.ts` or `entrypoints/background.ts`

## Troubleshooting

**Extension not loading or stays "Loading"?**
- Ensure `pnpm dev` is running
- Check that Chrome can reach the dev server (port 3000)
- Reload the extension from `chrome://extensions/`

**Changes not updating?**
- CSS updates should be instant
- For code changes, reload the extension manually
- Check browser console for errors (right-click side panel → Inspect)

**Need to clean up?**
- `.output/` folder contains build artifacts (safe to delete, will regenerate)
- `.wxt/` cache folder (safe to delete)

## Resources

- [WXT Documentation](https://wxt.dev)
- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)
- [React Documentation](https://react.dev)
