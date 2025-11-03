# AI Assistant

A modern, professional AI chat assistant application with a beautiful UI. Built with React and Vite, featuring light/dark themes, persistent conversation history, and a responsive design.

## Features

### Core Functionality
- **AI-Powered Responses**: Integrates with OpenAI's GPT-3.5-turbo for intelligent conversations
- **Real-time Chat**: Instant responses with typing indicators
- **Persistent History**: Conversations automatically saved to browser storage
- **Context Preservation**: All conversations retained between sessions

### User Interface
- **Light/Dark Themes**: Toggle between professional light and dark color schemes
- **Fully Responsive**: Beautiful UI on desktop, tablet, and mobile devices
- **Modern Design**: Clean interface with message bubbles and smooth animations
- **Professional Avatars**: SVG-based avatars for AI and user messages
- **Centered Desktop Layout**: Optimized viewing with max-width container

### User Experience
- **Auto-Resizing Input**: Text area grows with your message
- **Keyboard Shortcuts**: Press Enter to send, Shift+Enter for new line
- **Clear Conversations**: Remove history with professional confirmation modal
- **Empty State Design**: Welcoming interface when starting fresh
- **Typing Indicator**: Visual feedback while AI generates responses
- **Message Timestamps**: Track when each conversation occurred

## Theme Support

The application features a sophisticated theming system:

### Light Theme
- Clean white backgrounds
- Subtle gray accents
- Blue primary color (#0088cc)
- Green message bubbles (#d9fdd3)
- Professional typography

### Dark Theme
- Deep blue-gray backgrounds (#0e1621, #17212b)
- Muted color scheme
- Enhanced contrast for readability
- Blue-tinted message bubbles

## Tech Stack

- **React 18.2** - Modern React with hooks and Context API
- **Vite 5.0** - Fast build tool with Hot Module Replacement
- **OpenAI API** - GPT-3.5-turbo for AI responses
- **CSS3** - Custom properties, flexbox, and grid
- **LocalStorage API** - Persistent theme and conversation storage

## Prerequisites

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager
- **OpenAI API Key** ([Get one here](https://platform.openai.com/api-keys))

## Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd servimatt
```

### 2. Install Dependencies

```bash
npm install
```

or using yarn:

```bash
yarn install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
# On Windows (PowerShell)
Copy-Item env.example .env

# On Mac/Linux
cp env.example .env
```

Add your OpenAI API key to the `.env` file:

```env
VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
```

**Important**: Never commit your `.env` file to version control!

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at:
- Local: `http://localhost:5173`
- Network: `http://0.0.0.0:5173` (accessible from other devices on your network)

### 5. Build for Production

```bash
npm run build
```

Production files will be generated in the `dist/` directory.

### 6. Preview Production Build

```bash
npm run preview
```

## Project Structure

```
servimatt/
├── src/
│   ├── components/
│   │   ├── Avatar.jsx           # User and AI avatar components
│   │   ├── ChatHistory.jsx      # Message display with avatars
│   │   ├── ChatInput.jsx        # Auto-resizing input field
│   │   ├── MessageDisplay.jsx   # Typing indicator component
│   │   ├── Modal.jsx            # Confirmation modal
│   │   └── ThemeToggle.jsx      # Light/dark theme switcher
│   ├── context/
│   │   └── ThemeContext.jsx     # Theme state management
│   ├── styles/
│   │   └── App.css              # Global styles and theme variables
│   ├── utils/
│   │   └── api.js               # OpenAI API integration
│   ├── App.jsx                  # Main application component
│   └── main.jsx                 # React entry point
├── index.html                   # HTML template
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies and scripts
├── env.example                 # Environment variables template
└── README.md                   # This file
```

## Usage Guide

### Starting a Conversation

1. Type your question in the input field at the bottom
2. Press **Enter** to send (or **Shift+Enter** for a new line)
3. Watch the typing indicator as the AI processes your request
4. View the response in the chat area with timestamps

### Managing Conversations

- **Clear History**: Click the red trash icon in the header
- **Theme Toggle**: Click the sun/moon icon in the header
- **Scroll Messages**: Use mouse wheel or touch gestures to navigate history

### Message Types

- **Your Messages**: Displayed with green bubble and user avatar on the right
- **AI Responses**: Displayed with white/dark bubble and AI sparkle avatar on the left

## Configuration

### API Settings

Modify AI behavior in `src/utils/api.js`:

```javascript
{
  model: 'gpt-3.5-turbo',  // or 'gpt-4' for better responses
  temperature: 0.7,         // Creativity (0-1)
  max_tokens: 500          // Response length limit
}
```

### Theme Customization

Edit CSS variables in `src/styles/App.css`:

```css
:root[data-theme="light"] {
  --primary-color: #0088cc;
  --message-out-bg: #d9fdd3;
  /* ... more variables */
}
```

### Desktop Layout Width

Adjust maximum width in `src/styles/App.css`:

```css
.app-main {
  max-width: 1400px; /* Change this value */
}
```

## Troubleshooting

### API Key Issues

**Error**: "OpenAI API key not found"

**Solutions**:
- Verify `.env` file exists in root directory
- Check that `VITE_OPENAI_API_KEY` is set correctly
- Restart the development server after adding the key

### API Request Failures

**Error**: "API request failed"

**Solutions**:
- Verify your API key is valid and has credits
- Check internet connection
- Visit [OpenAI Status Page](https://status.openai.com/)
- Ensure API key has proper permissions

### Theme Not Persisting

**Solution**: Check browser's localStorage is enabled and not blocked

### Port Already in Use

**Error**: "Port 5173 is already in use"

**Solutions**:
- Stop other processes using port 5173
- Modify port in `package.json` dev script: `vite --port=3000`

### Build Errors

**Solutions**:
- Ensure Node.js version 16+ is installed
- Delete `node_modules` and run `npm install` again
- Clear npm cache: `npm cache clean --force`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

- **Mobile**: < 768px - Full-width layout
- **Tablet**: 768px - 1400px - Centered with padding
- **Desktop**: > 1400px - Max-width centered container

## Design Features

### Avatar System
- **AI Avatar**: Sparkle icon with blue gradient
- **User Avatar**: Person icon with green gradient
- Three sizes: small (32px), medium (40px), large (42px)

### Message Bubbles
- Rounded corners with tail
- Shadow effects for depth
- Color-coded by sender
- Timestamp display

### Input Field
- Auto-resizing textarea
- Rounded pill shape
- Send button with scale animation
- Disabled state when empty

### Modals
- Backdrop blur effect
- Slide-up animation
- Keyboard support (ESC to close)
- Click outside to dismiss

## Security

- API keys stored in environment variables
- No sensitive data in source code
- Local-only data storage
- HTTPS recommended for production

## Deployment

### Vercel

```bash
npm run build
vercel --prod
```

### Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- [OpenAI](https://openai.com/) for providing the GPT API
- [React Team](https://react.dev/) for the amazing framework
- [Vite](https://vitejs.dev/) for the blazing-fast build tool

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Made with React + Vite**