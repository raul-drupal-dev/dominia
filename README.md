# DominIA — Your AI study companion

DominIA is a student-focused tool that converts your notes and study materials into exam questions, practice tests and simple study plans so you can study smarter and faster.

In short: upload content (PDF, URL or text), DominIA extracts the main topics and generates exercises and mock exams for practice.

Who is this for?

- Students of any level who want to create quick mock exams and practice tests.
- Self-learners who need an assistant to generate questions and organize study material.

What it can do for you

- Automatic generation of questions and answers from your materials.
- Practice exam simulator to rehearse under test conditions.
- Basic study plans and simple progress tracking.
- Ingestion of materials: PDF, URL and plain text files.
- Automatic topic tagging to organize content.
- Modular connectors for different model providers.

Get started in 5 minutes (minimum required)

Basic requirements:

- Docker Desktop (recommended): https://www.docker.com/get-started
- (Optional) Node.js if you want to run the frontend locally: https://nodejs.org/

Note about AI providers

- Currently DominIA uses OpenAI. To enable generation and extraction features you need an OpenAI account and an API key. Sign up at https://platform.openai.com/ and add your key to the `.env` file as `OPENAI_API_KEY` (see `.env.example`).

Basic steps:

1. Clone the repository:

```bash
git clone git@github.com:raul-drupal-dev/dominia.git && cd DominiA
```

2. Copy the example environment file and edit variables if needed (optional):

```bash
cp .env.example .env
# edit .env if you will use external APIs
```

3. Start the application with Docker (development mode):

```bash
make dev
```

This command starts all required services inside Docker containers (backend, vector-enabled database, etc.). Avoid running Python or DB commands directly on your machine unless you know what you're doing.

4. Quick check:

```bash
curl http://localhost:8000/api/v1/health
```

If everything is OK you will get a simple response confirming the backend is running.

Frontend (optional)

To run the local UI in another terminal:

```bash
cd frontend
npm install
npm run dev
# open the URL Vite shows (for example http://localhost:5173)
```

First things to try (student suggestions)

- Upload a PDF with your notes and generate a 10-question test.
- Run short mock exams by topic to review before an exam.
- Ask for short summaries of each unit for quick revisions.

Where to look for more information

- Technical documentation and architecture: `doc/architecture/`
- Backend code: `backend/app/`
- Modules and integrations: `modules/`

Common issues

- Docker not installed: install Docker Desktop from https://www.docker.com/get-started
- Port already in use: check logs with `make logs` and adjust ports in `docker-compose.yml` if necessary.

Contributing or asking for help

- Want DominIA adapted to your course or syllabus? Open an issue or contact the team.
- Interested in developing? Add modules under `modules/` to connect new services or formats.

Would you like a step-by-step example for generating an exam from a PDF? I can create a short HOWTO with commands and screenshots.
