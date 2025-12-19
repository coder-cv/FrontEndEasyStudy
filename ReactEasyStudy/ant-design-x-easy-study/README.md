# Ant Design X Easy Study

A React-based demo project using [Ant Design X](https://ant-design-x.gitee.io/) for building intelligent, visually appealing AGI product interfaces.

## Features

- Modern React (v19) + TypeScript
- Ant Design X components and markdown support
- Multi-language support (English & Chinese)
- Chat interface with conversation management
- File upload (mocked)
- Proxy server for API requests

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation

```sh
npm install
```

### Development

Start the Vite dev server:

```sh
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build

To build for production:

```sh
npm run build
```

### Lint

To lint the codebase:

```sh
npm run lint
```

### Proxy Server

A proxy server is included for forwarding chat API requests:

```sh
node proxy.js
```

This will start a proxy at [http://localhost:5000](http://localhost:5000).

## Project Structure

```
├── public/
├── src/
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   ├── locate.tsx      # Locale definitions
│   ├── utils.tsx       # Utility functions
│   ├── assets/
│   ├── App.css
│   ├── index.css
├── package.json
├── vite.config.ts
├── proxy.js
├── tsconfig*.json
├── README.md
```

## License

This project is for study and demo purposes.