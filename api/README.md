# Health Chat API

## API Endpoints

### Chat Endpoints
- `POST /api/chat` - Stream chat responses from AI assistant

### Health Endpoints
- `POST /health/bloodwork` - Upload blood work results (authenticated)
- `GET /health/ai/recommendations` - Get AI health recommendations (authenticated)

## Environment Variables

Create a `.env` file with the following variables:

```env
OPENAI_API_KEY=your_openai_api_key
JWT_SECRET=your_jwt_secret_key
```

## Running the Application

```bash
# Install dependencies
pip install -r requirements.txt

# Run the development server
uvicorn api.index:app --reload
```
