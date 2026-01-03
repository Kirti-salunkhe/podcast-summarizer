from youtube_transcript_api import YouTubeTranscriptApi
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from dotenv import load_dotenv
import os


load_dotenv()

def get_transcript_from_url(url):
    video_id=url.split("v=")[-1].split("&")[0]
    ytt=YouTubeTranscriptApi()
    transcript=ytt.fetch(video_id)
    # print(transcript)
    return transcript

def summarize_video(url:str)->str :
    llm=ChatOpenAI(
        model="gpt-4o-mini",
        api_key=os.getenv("OPEN_API_KEY")
    )
    transcript=get_transcript_from_url(url)
    prompt=ChatPromptTemplate.from_template("Summarize this text :\n\n{text}")
    chain=prompt | llm
    summary=chain.invoke({"text":transcript})
    print(summary)
    return summary.content


summarize_video("https://www.youtube.com/watch?v=67_aMPDk2zw")