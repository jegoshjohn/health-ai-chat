# HealthAI Health Companion

A simplified, AI-powered health and wellness companion with personalized guidance. This project has been optimized by removing unnecessary bloat and dependencies.

## Features

- **AI Health Assistant**: Get personalized health and fitness advice
- **Clean UI**: Simplified, modern interface without unnecessary complexity
- **Fast Performance**: Optimized for speed and efficiency
- **Minimal Dependencies**: Only essential packages included

## Tech Stack

### Frontend
- **Next.js 13** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **AI SDK** - AI integration

### Backend
- **FastAPI** - Python web framework
- **OpenAI GPT-4** - AI model
- **Pydantic** - Data validation

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.8+
- Docker (optional)
- OpenAI API key

### Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd health-chat
   ```

2. **Install dependencies**
   ```bash
   # Frontend
   pnpm install
   
   # Backend
   pip install -r requirements.txt
   ```

3. **Set environment variables**
   ```bash
   export OPENAI_API_KEY="your-api-key-here"
   ```

4. **Run the application**
   ```bash
   # Development mode
   npm run dev
   
   # Or using Docker
   make dev
   ```

### Docker Deployment

```bash
# Build and run
make build
make dev

# Clean up
make clean
```

## Project Structure

```
health-chat/
├── api/                 # FastAPI backend
├── app/                 # Next.js app directory
├── components/          # React components
├── lib/                 # Utility functions
├── hooks/               # Custom React hooks
└── public/              # Static assets
```

## What Was Removed

This project has been cleaned up by removing:

- **Unused dependencies**: `@ai-sdk/ui-utils`, `usehooks-ts`, `zod`, `framer-motion`
- **Complex UI libraries**: `react-markdown`, `remark-gfm`, `tailwindcss-animate`
- **Unused components**: Weather widget, complex markdown renderer
- **Over-engineered features**: Complex button variants, unnecessary animations
- **Deployment complexity**: Simplified Docker setup, removed health checks

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
