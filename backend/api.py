from fastapi import FastAPI,HTTPException
from pydantic import BaseModel
from summarizer import summarize_video
from fastapi.middleware.cors import CORSMiddleware


app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class VideoRequest(BaseModel):
    url:str

@app.post("/summary")
async def summarizer(request:VideoRequest):
    try:
        summary=summarize_video(request.url) 
        return {"summary":summary}   
    except Exception as e:
        raise HTTPException(status_code=500,detail=str(e))