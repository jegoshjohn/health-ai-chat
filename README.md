# HealthAI Health Assistant

An AI-powered health and wellness companion with personalized guidance.

## Features
- **Real-time Chat**: Stream responses with AI SDK
- **Health-focused**: Specialized in nutrition, exercise, wellness, and mental health
- **Comprehend API**:  Upload PDF and get insights, entities with AWS Comprehend results

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Styling with animations
- **AI SDK** - OpenAI integration

### Backend
- **FastAPI** - Python web framework
- **OpenAI GPT-4o** - AI model
- **Pydantic** - Data validation
- **JWT** - Authentication
- **AWS Comprehend Medical** - Medical document analysis (health.py, comprehend.py)

## Quick Start

### Prerequisites
- Node.js 18+
- Python 3.8+
- OpenAI API key

### Setup

1. **Clone and install**
   ```bash
   git clone <repository-url>
   cd health-chat
   pnpm install
   ```

2. **Environment variables**
   ```bash
   # Create .env file
   echo "OPENAI_API_KEY=your-api-key-here" > .env
   ```

3. **Run development servers**
   ```bash
   # Runs both frontend (Next.js) and backend (FastAPI) concurrently
   pnpm dev
   ```

4. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
