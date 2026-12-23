<div align="center">
  <img src="packages/shared/assets/favicon.png" alt="Dual IP Info logo" width="96" />

  <h1>Dual IP Info</h1>

  <p>A Chrome extension that shows your public and private IP addresses, where they are located and how they change over time.</p>

  <p>
    <a href="https://chrome.google.com/webstore/detail/dual-ip-info/mkogjkljakhdcbajpejnkkmfhngbojhi"><strong>Add to Chrome</strong></a>
    ·
    <a href="https://dualipinfo.online">Website</a>
    ·
    <a href="https://github.com/morohoschidanieli/dual-ip-info/issues">Report a bug</a>
  </p>

  <img src="apps/web/src/assets/application_screenshot.png" alt="The extension popup showing the public IP, the private IP and the recent IP history" width="720" />
</div>

## ✨ Features

- **Public and private IPs:** see both addresses in one click, with optional IPv6 support
- **Location details:** country, city, continent, coordinates and flag for your public IP
- **IP history:** the last 3, 6 or 9 addresses, with date and time
- **Change notifications:** optional background checks every 0.5, 1, 2, 5 or 10 minutes
- **Personalization:** light, dark or system theme, plus date and time formats
- **19 languages**

## 🔒 Privacy

The extension needs no account. Your IP history and settings are stored locally, in `chrome.storage`. IP and location details are requested directly from [ipwho.is](https://ipwho.is), without passing through a server of ours.

## 🛠️ Tech stack

| Area | Technologies |
| --- | --- |
| UI | React 19, TypeScript, Chakra UI |
| State and languages | Redux Toolkit, redux-persist, react-i18next |
| Extension | Chrome Manifest V3, service worker |
| Tooling | Turborepo, npm workspaces, Vite, Vitest, ESLint |
| CI/CD | GitHub Actions, GitHub Pages, Chrome Web Store |

## 📦 Project structure

```text
apps/
  extension/           Chrome extension
  web/                 Presentation website and privacy policy
packages/
  shared/              Assets, styles and components used by both apps
  ui/                  UI package, not used by the apps yet
  eslint-config/       Shared ESLint configuration
  typescript-config/   Shared TypeScript configuration
```

## 🚀 Getting started

You need Node.js 24, the version used in CI, and npm.

```bash
git clone https://github.com/morohoschidanieli/dual-ip-info.git
cd dual-ip-info
npm install
cp .env.shared.example .env.shared
```

Fill in the values in `.env.shared`. Both apps read their title and links from it.

### Run the website

```bash
npm run dev:web
```

### Run the extension as a web page

```bash
npm run dev:extension
```

To check the exact build that is published to the test environment:

```bash
npm run build:extension:test
npm run preview:extension:test
```

The web page keeps its data in `localStorage`. Background checks, notifications and the badge need the `chrome.*` APIs, so test them with the extension loaded in Chrome.

### Load the extension in Chrome

1. Build it:

   ```bash
   npm run build:extension:chrome
   ```

2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select `apps/extension/dist`.

After a change, build again and reload the extension from the same page.

## 📜 Scripts

Run these from the root of the repository.

| Command | What it does |
| --- | --- |
| `npm run dev:web` | Starts the website in development mode |
| `npm run build:web` | Builds the website into `apps/web/dist` |
| `npm run build:extension:chrome` | Builds the extension and adds the Chrome manifest |
| `npm run dev:extension` | Starts the extension as a web page in development mode |
| `npm run build:extension:test` | Builds the extension as a web page into `apps/extension/dist-test` |
| `npm run preview:extension:test` | Serves the web page build locally |
| `npm run lint` | Lints all apps |
| `npm --workspace web run test` | Runs the website tests |
| `npm --workspace extension run test` | Runs the extension tests |
| `npm run format` | Formats the code with Prettier |

## 🚢 Releases

- **Test environment:** the extension as a web page, at [dualipinfo.online/dev](https://dualipinfo.online/dev/). Deployed when changes in `apps/extension` reach `develop`.
- **Website:** deployed to GitHub Pages when changes in `apps/web` reach `main`.
- **Extension:** built when changes in `apps/extension` reach `main`. Publishing to the Chrome Web Store is a manual run of the **Extension - production** workflow, with `confirm` checked.

Changes are listed in the changelog of each app: [extension](apps/extension/CHANGELOG.md) and [website](apps/web/CHANGELOG.md).

## 🤝 Contributing

Bug reports, ideas and pull requests are welcome. Read the [contribution guide](CONTRIBUTING.md) first: it covers commit messages, versioning and changelogs.

## 📬 Contact

Daniel Morohoschi: [morohoschidanieliosif.site](https://morohoschidanieliosif.site) · [morohoschidaniel.dev@icloud.com](mailto:morohoschidaniel.dev@icloud.com)

## 📄 License

Released under the [MIT License](LICENSE).
