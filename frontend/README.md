# Podcast Summarizer Frontend

A React frontend application for summarizing YouTube videos using AI. Built with Vite, React, and Tailwind CSS.

## Features

- Clean, responsive UI for entering YouTube URLs
- Real-time video summarization
- Modern design with Tailwind CSS
- Fast development with Vite and HMR

## Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Axios** - HTTP client for API calls
- **Lucide React** - Icon library

## Setup

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:5173
   ```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage

1. Enter a YouTube video URL in the input field
2. Press Enter or click the search icon
3. Wait for the AI-generated summary to appear

## API Integration

The frontend connects to the backend API at `http://127.0.0.1:8000/summary` to process video URLs and generate summaries.

## Project Structure

```
frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   └── Main.jsx        # Main component with URL input and summary display
│   ├── assets/
│   ├── App.jsx             # Root component
│   ├── App.css             # App styles
│   ├── index.css           # Global styles
│   └── main.jsx            # Entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind configuration
└── README.md               # This file
```

## Development

**Hot Module Replacement (HMR)** is enabled for fast development. Changes to React components will be reflected immediately without losing component state.

**ESLint** is configured with React-specific rules for code quality.
