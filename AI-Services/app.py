from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from model import pipe

import uuid
import os

app = FastAPI()

os.makedirs("generated", exist_ok=True)

app.mount(
    "/generated",
    StaticFiles(directory="generated"),
    name="generated"
)

class PromptRequest(BaseModel):
    prompt: str


@app.post("/generate")
def generate_image(data: PromptRequest):

    image = pipe(
        data.prompt
    ).images[0]

    filename = f"{uuid.uuid4()}.png"

    path = os.path.join(
        "generated",
        filename
    )

    image.save(path)

    return {
        "success": True,
        "imageUrl":
        f"http://localhost:8000/generated/{filename}"
    }