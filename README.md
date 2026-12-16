<div align="center">
  <img src="./public/assets/images/red%20batman.png" alt="Red Batman artwork" width="100%" />
  <h1>MOHAMMED NOUMAN</h1>
  <h3>THE DIGITAL DOSSIER</h3>
  <p><i>Built in the shadows. Designed with purpose.</i></p>
  <a href="https://nouman.in"><img src="https://img.shields.io/badge/ENTER_THE_SITE-990000?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" /></a>
  <img src="https://img.shields.io/badge/PROJECT-PERSONAL_PORTFOLIO-111111?style=for-the-badge&labelColor=990000" alt="Personal portfolio" />
</div>

---

## 01 / THE MISSION

A cinematic, Batman-inspired personal portfolio built to showcase my work as a software developer, IT undergraduate and six-time hackathon prize winner. The interface combines a black and crimson visual identity with smooth animations, interactive project navigation and an AI-powered assistant.

Rather than presenting a static résumé, the website brings together my projects, technical skills, professional experience, achievements, certifications and contact information in one interactive experience.

## 02 / THE ARSENAL

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-111111?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-990000?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-111111?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-990000?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/GSAP-111111?style=for-the-badge&logo=gsap&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/Sanity-990000?style=for-the-badge&logo=sanity&logoColor=white" alt="Sanity" />
  <img src="https://img.shields.io/badge/Gemini-111111?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini" />
  <img src="https://img.shields.io/badge/Vercel_AI_SDK-990000?style=for-the-badge&logo=vercel&logoColor=white" alt="AI SDK" />
  <img src="https://img.shields.io/badge/Bun-111111?style=for-the-badge&logo=bun&logoColor=white" alt="Bun" />
</div>

| Technology | Purpose |
| :--- | :--- |
| Next.js / React | Builds the website, reusable components and backend API routes. |
| TypeScript | Adds type safety and helps catch coding mistakes. |
| Tailwind CSS | Creates the responsive layouts, typography and red-and-black theme. |
| Framer Motion | Handles smooth transitions and interactive animations. |
| GSAP | Powers advanced text and scroll animations using SplitText and ScrollTrigger. |
| Sanity CMS | Manages project information and images without editing source code. |
| GROQ | Retrieves and sorts project data from Sanity. |
| Google Gemini | Generates responses for NOVA, the portfolio assistant. |
| Vercel AI SDK | Connects the AI model to the chat interface and supports streaming responses. |
| Bun | Runs development commands and manages dependencies. |
| Node.js | Provides the JavaScript runtime for development and server-side execution. |
| Git / GitHub | Tracks source code changes and manages version control. |
| Vercel | Hosts the Next.js application and its API routes. |
| GoDaddy | Provides the custom domain and DNS management. |

## 03 / FIELD RECORDS

| Section | What it contains |
| :--- | :--- |
| Home | Introduction and cinematic visual identity. |
| Projects | Interactive project previews, descriptions, roles and external links. |
| Skills | Technical tools and development capabilities. |
| Experience | Professional experience and technical chapter involvement. |
| Awards | Hackathon and competition achievements. |
| Certifications | Technical learning and credentials. |
| Contact | Ways to connect and collaborate. |

## 04 / NOVA — NOUMAN'S VIRTUAL ASSISTANT

NOVA is an AI-powered assistant that helps visitors explore my portfolio through natural conversation. Visitors can ask about my projects, skills, internships, achievements and background instead of searching through every section manually.

- Google Gemini powers the responses.
- The Vercel AI SDK connects the frontend to the backend chat route.
- A dedicated knowledge base provides portfolio-specific information.
- A system prompt guides the assistant's behavior and scope.
- A 12-question usage limit helps control usage.
- The Gemini API key stays on the server, away from browser code.

```mermaid
flowchart LR
    A[Visitor] --> B[NOVA interface]
    B --> C[Next.js chat API]
    D[Knowledge base] --> C
    E[System prompt] --> C
    C --> F[Google Gemini]
    F --> C
    C --> B
    classDef dark fill:#111111,stroke:#b91c1c,color:#ffffff;
    class A,B,C,D,E,F dark;
```

NOVA's static knowledge base is maintained separately from Sanity project content. Updating a project in Sanity does not automatically update NOVA's knowledge unless dynamic retrieval is added.

## 05 / THE CONTENT VAULT — SANITY CMS

The Projects section is powered by Sanity instead of a hardcoded project array. The embedded Studio provides an authenticated dashboard for managing published content.

Each project contains a title, year, URL, preview image, description, roles and display order.

```mermaid
flowchart LR
    A[Sanity Studio] --> B[Sanity Content Lake]
    B -->|GROQ query| C[Next.js Projects section]
    B --> D[Sanity image CDN]
    D --> C
    classDef dark fill:#111111,stroke:#b91c1c,color:#ffffff;
    class A,B,C,D dark;
```

To add a project, open `/studio`, sign in, select Projects, create a document, upload an image and publish. Published content appears on the portfolio after fetching or cache refresh, without a code deployment.

## 06 / CASE FILES — PROJECT STRUCTURE

The following is a simplified map of the application; additional components and configuration files may exist.

```text
portfolio-web/
├── public/
│   └── assets/
│       └── images/
│           └── red batman.png
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       └── route.ts
│   │   ├── studio/
│   │   │   └── [[...tool]]/
│   │   │       └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── Projects.tsx
│   ├── lib/
│   │   ├── knowledge.ts
│   │   ├── systemPrompt.ts
│   │   └── rateLimit.ts
│   └── sanity/
│       ├── lib/
│       │   ├── client.ts
│       │   └── queries.ts
│       ├── schemaTypes/
│       │   ├── index.ts
│       │   └── project.ts
│       ├── env.ts
│       └── structure.ts
├── sanity.config.ts
├── sanity.cli.ts
├── next.config.ts
├── package.json
├── .env.local           # Local only; never commit
├── .gitignore
└── README.md
```

| Location | Responsibility |
| :--- | :--- |
| `src/app` | Website pages, global layout and API routes. |
| `src/components` | Reusable interface sections and animations. |
| `src/lib` | Chatbot knowledge, instructions and usage controls. |
| `src/sanity` | CMS schemas, client configuration and content queries. |
| `public/assets/images` | Local artwork and visual assets. |
| `next.config.ts` | Next.js configuration, including permitted remote images. |

## 07 / INITIALIZE THE SYSTEM

**Requirements:** A compatible Node.js version (24 LTS recommended), Bun, a Sanity project and a Gemini API key.

Clone this repository, open its root directory and install dependencies:

```bash
bun install
```

Create a `.env.local` file in the root directory:

```dotenv
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

Use the exact environment variable names required by your local configuration. Add `NEXT_PUBLIC_SANITY_API_VERSION` if your Sanity configuration requires it.

Never commit private API keys or tokens. The public Sanity project ID and dataset name are configuration values, not private credentials.

Start the development server:

```bash
bun run dev
```

| Local endpoint | Purpose |
| :--- | :--- |
| `http://localhost:3000` | Portfolio |
| `http://localhost:3000/studio` | Sanity Studio |
| `http://localhost:3000/api/chat` | Chat API endpoint |

Allow `http://localhost:3000` in the Sanity project's CORS settings and enable credentials for Studio authentication. Publish at least one project document to populate the Projects section.

To check the production build:

```bash
bun run build
```

## 08 / DEPLOYMENT PROTOCOL

The application is designed for deployment on Vercel with a GitHub repository and a custom GoDaddy domain.

1. Push the source code to GitHub, excluding `.env.local`.
2. Import the repository into Vercel using the Next.js preset.
3. Configure environment variables in the Vercel project settings.
4. Deploy the application.
5. Add the custom domain and configure the DNS records supplied by Vercel.
6. Add the production origin to Sanity CORS with credentials enabled for Studio.
7. Verify HTTPS, project loading and NOVA responses.

## 09 / OPEN CHANNEL

**Mohammed Nouman** — Information Technology undergraduate, software developer and hackathon enthusiast.

Interested in full-stack development, artificial intelligence, automation and building practical technology solutions.

<div align="center">
  <a href="https://nouman.in"><img src="https://img.shields.io/badge/PORTFOLIO-NOUMAN.IN-990000?style=for-the-badge&logo=vercel&logoColor=white&labelColor=111111" alt="Visit portfolio" /></a>
  <br />
  <br />
  <img src="https://img.shields.io/badge/END_OF_FILE-111111?style=for-the-badge" alt="End of file" />
  <p><i>Every project tells a story. Every line of code leaves a mark.</i></p>
</div>
