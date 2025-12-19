# Pickabook Magic Prototype

A personalized illustration generator for children, built with Next.js (JavaScript) and Replicate.

## 🏗️ Architecture

```mermaid
graph TD
    User[User] -->|Uploads Photo| UI[Next.js Frontend]
    UI -->|POST /api/generate| API[Next.js API Route]
    API -->|Image + Prompt| Replicate[Replicate API]
    Replicate -->|Instant-ID Model| AI[AI Processing]
    AI -->|Generated Image URL| API
    API -->|JSON Response| UI
    UI -->|Display| User
```

## 🧠 Model Choice

**Model:** `wangfuyun/instantid` (via Replicate)

**Justification:**
- **Identity Preservation:** InstantID is currently state-of-the-art for preserving facial identity while applying strong stylistic changes.
- **Stylization:** It handles "flat vector art" and "illustration" styles very well without losing the subject's likeness.
- **Speed:** It is relatively fast compared to training LoRAs (Dreambooth), making it suitable for a "magic" user experience.
- **Control:** It allows for `pose` control (using the template) and `style` control via prompts.

## ⚠️ Limitations

1.  **Pose Mismatch:** The current implementation uses the template image as a pose reference. If the child's photo has a drastically different head angle than the template, the result might look unnatural or the face might not align perfectly with the astronaut body.
2.  **Background Consistency:** InstantID regenerates the entire image based on the prompt and control inputs. While we try to keep the composition similar to the template, the background details (planets, stars) will be re-imagined by the AI, not exact pixel-perfect copies of the original template.
3.  **Latency:** Cold boots on Replicate can take a few minutes.
4.  **Cost:** Each generation costs money on Replicate.

## 🚀 Future Improvements (v2)

1.  **Face Swap + Style Transfer Pipeline:** For better background preservation, we could use a dedicated Face Swap model (like `inswapper`) to replace the face in the *original* template, and then run a weak Image-to-Image style transfer to blend the edges.
2.  **ComfyUI Backend:** Deploy a custom ComfyUI workflow on a GPU server. This would allow for complex pipelines (e.g., Masking the face area -> Inpainting with IP-Adapter) to keep the background 100% identical.
3.  **User Templates:** Allow users to select from multiple story templates.
4.  **Real-time Preview:** Use faster models (like SDXL Turbo) for near-instant feedback.

## 🛠️ Setup & Run

1.  **Clone the repo**
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Set API Key:**
    Copy the example environment file:
    ```bash
    cp .env.example .env.local
    ```
    Then edit `.env.local` and add your Replicate API token:
    ```env
    REPLICATE_API_TOKEN=r8_...
    ```
    > **Note:** You can get your token from [replicate.com/account/api-tokens](https://replicate.com/account/api-tokens).

4.  **Run locally:**
    ```bash
    npm run dev
    ```
5.  **Open:** `http://localhost:3000`
