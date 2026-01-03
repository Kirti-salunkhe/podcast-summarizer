# Podcast Summarizer Backend

A FastAPI backend service that summarizes YouTube video content using OpenAI's GPT models.

## Features

- Extract transcripts from YouTube videos
- Generate AI-powered summaries using OpenAI GPT-4o-mini
- CORS enabled for frontend integration
- Simple REST API interface

## Setup

### Prerequisites
- Python 3.8+
- OpenAI API key

### Installation

1. **Create virtual environment:**
   ```bash
   python -m venv venv
   venv\Scripts\activate  # Windows
   source venv/bin/activate  # macOS/Linux
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Environment setup:**
   ```bash
   copy .env.example .env  # Windows
   cp .env.example .env    # macOS/Linux
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```
   OPEN_API_KEY=your_actual_openai_key
   ```

4. **Run the server:**
   ```bash
   uvicorn api:app --reload --host 127.0.0.1 --port 8000
   ```

## API Documentation

### Endpoints

#### POST /summary
Generate a summary from a YouTube video URL.

**Request:**
```json
{
  "url": "https://www.youtube.com/watch?v=VIDEO_ID"
}
```

**Response:**
```json
{
  "summary": "Generated video summary..."
}
```

**Supported URLs:**
- YouTube videos with available transcripts

### Error Responses

```json
{
  "detail": "Error message"
}
```

## Configuration

| Variable | Description | Default |
|----------|-------------|----------|
| `OPEN_API_KEY` | OpenAI API key | Required |
| `HOST` | Server host | 127.0.0.1 |
| `PORT` | Server port | 8000 |
| `CORS_ORIGINS` | Allowed origins | http://localhost:5173 |

## Development

**Run with auto-reload:**
```bash
uvicorn api:app --reload
```

**Access API docs:**
- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

## Project Structure

```
backend/
├── api.py               # FastAPI application
├── summarizer.py        # Video summarization logic
├── requirements.txt     # Python dependencies
├── .env.example        # Environment variables template
├── .env                # Your environment variables (not in git)
├── .gitignore          # Git ignore rules
└── README.md           # This documentation
```