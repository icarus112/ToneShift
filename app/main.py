from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from deep_translator import GoogleTranslator
import requests

from app.core.pydantic import TranslateRequest

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")

@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    #в шаблон передается переменная request, которая необходима для корректной работы шаблона
    return templates.TemplateResponse(
        request,
        "index.html"
    )

@app.post("/translate")
async def translate(data: TranslateRequest):
    if not data.text.strip():
        return {"error": "Empty text"}
    try:

        translated = GoogleTranslator(
            source=data.source,
            target=data.target,
        ).translate(data.text)

        return {
            "translated_text": translated
        }
    except Exception as e:
        return {"error": str(e)}

