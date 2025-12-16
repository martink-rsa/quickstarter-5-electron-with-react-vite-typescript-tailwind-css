# Quickstarter 5

![Quickstarter 5 Electron React example](./quickstarter-5-electron-react-example.png)

A modern Electron desktop application starter with React, Vite, TypeScript, and Tailwind CSS.

## Tech Stack

- **Electron** - Cross-platform desktop apps
- **React 19** - UI framework
- **Vite** - Fast build tool
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Utility-first styling

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (included with Node.js)
- Git

## Getting Started

Follow these steps to get the application running on your local machine:

### 1. Clone the Repository

```bash
git clone https://github.com/martink-rsa/quickstarter-5-electron-with-react-vite-typescript-tailwind-css.git
```

### 2. Navigate to the Project Directory

```bash
cd quickstarter-5-electron-with-react-vite-typescript-tailwind-css
```

### 3. Install Dependencies

```bash
npm install
```

This will install all required dependencies including Electron, React, and development tools.

### 4. Start the Development Server

```bash
npm start
```

The Electron application will launch automatically with hot-reload enabled. Any changes you make to the source code will be reflected immediately.

## Available Scripts

| Command           | Description                             |
| ----------------- | --------------------------------------- |
| `npm start`       | Start the app in development mode       |
| `npm run package` | Package the app for distribution        |
| `npm run make`    | Create platform-specific distributables |
| `npm run lint`    | Run ESLint                              |

## Building for Production

### Package the App

Create a packaged version of your application:

```bash
npm run package
```

### Create Installers

Generate platform-specific installers (DMG for macOS, EXE for Windows, etc.):

```bash
npm run make
```

The output will be available in the `out` directory.

## Project Structure

```
├── src/
│   ├── main.ts          # Electron main process
│   ├── preload.ts       # Preload script
│   ├── renderer.tsx     # React entry point
│   └── App.tsx          # Main React component
├── index.html           # HTML template
├── vite.main.config.ts  # Vite config for main process
├── vite.renderer.config.ts # Vite config for renderer
└── package.json
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

- [GitHub Repository](https://github.com/martink-rsa/quickstarter-5-electron-with-react-vite-typescript-tailwind-css)
- [Discussions](https://github.com/martink-rsa/quickstarter-5-electron-with-react-vite-typescript-tailwind-css/discussions)
- [Issues](https://github.com/martink-rsa/quickstarter-5-electron-with-react-vite-typescript-tailwind-css/issues)

## Learn More

Want to learn web development, generating media with AI, and more? Check out free courses and resources at [The Road to Dev](https://www.theroadtodev.com).

## License

MIT
