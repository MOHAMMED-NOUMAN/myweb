
<div align="center">
  <img src="./public/assets/images/red%20bat.png" alt="Red Batman artwork" width="100%" />
  <h1>MOHAMMED NOUMAN</h1>
  <h3>THE DIGITAL DOSSIER</h3>
  <p><i>Built in the shadows. Designed with purpose.</i></p>
  <a href="https://nouman.in">
    <img src="https://img.shields.io/badge/ENTER_THE_SITE-990000?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" />
  </a>
  <img src="https://img.shields.io/badge/PROJECT-PERSONAL_PORTFOLIO-111111?style=for-the-badge&labelColor=990000" alt="Personal portfolio" />
</div>

---

## 01 / THE MISSION

A cinematic, Batman-inspired personal portfolio built to showcase my work as a software developer, IT undergraduate and six-time hackathon prize winner. The interface combines a black and crimson visual identity with smooth animations, interactive project navigation and an AI-powered virtual assistant.

Rather than presenting a static résumé, the website brings together my projects, technical skills, professional experience, achievements and certifications in one interactive experience.

## 02 / THE ARSENAL

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-111111?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-990000?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-111111?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-990000?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/GSAP-111111?style=for-the-badge&logo=gsap&logoColor=white" alt="GSAP" />
  <img src="https://img.shields.io/badge/Sanity-990000?style=for-the-badge&logo=sanity&logoColor=white" alt="Sanity" />
  <img src="https://img.shields.io/badge/Gemini_3.5_Flash_Lite-111111?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini 3.5 Flash Lite" />
  <img src="https://img.shields.io/badge/Vercel_AI_SDK-990000?style=for-the-badge&logo=vercel&logoColor=white" alt="AI SDK" />
  <img src="https://img.shields.io/badge/npm-111111?style=for-the-badge&logo=npm&logoColor=white" alt="npm" />
  <img src="https://img.shields.io/badge/Node.js-990000?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
</div>

| Technology | Purpose |
| :--- | :--- |
| Next.js / React | Builds the website, reusable components and backend API routes. |
| TypeScript | Provides type safety and improves code maintainability. |
| Tailwind CSS | Creates responsive layouts, typography and the black-and-crimson visual identity. |
| Framer Motion | Handles smooth transitions, entrance animations and interactive elements. |
| GSAP | Powers advanced text and scroll animations using SplitText and ScrollTrigger. |
| Sanity CMS | Manages project information and images without modifying source code. |
| GROQ | Retrieves and sorts project data from Sanity. |
| Gemini 3.5 Flash Lite | Powers BATCOM, the AI-powered portfolio assistant. |
| Vercel AI SDK | Connects the AI model to the chat interface and supports streaming responses. |
| npm | Manages project dependencies and executes development and build scripts. |
| Node.js | Provides the JavaScript runtime for development and server-side execution. |
| Git / GitHub | Tracks source code changes and manages version control. |
| Vercel | Hosts the Next.js application and its API routes. |
| GoDaddy | Provides the custom domain and DNS management. |

## 03 / FIELD RECORDS

### Navigation

| Section | What it contains |
| :--- | :--- |
| HOME | Personal introduction and cinematic visual identity. |
| PROJECTS | Interactive project previews, descriptions, roles and external links. |
| SKILLS | Technical tools, frameworks and development capabilities. |
| EXPERIENCE | Professional experience and technical chapter involvement. |
| AWARDS & CERTIFICATIONS | Hackathon achievements, competition results and technical credentials. |

### Interface Highlights

- Batman-inspired black-and-crimson visual identity.
- Cinematic typography and animated text reveals.
- Scroll-triggered animations powered by GSAP and Framer Motion.
- Interactive project showcases powered by Sanity CMS.
- Cinematic segmented experience timeline with synchronized scroll and click navigation.
- Interactive awards and certification showcases.
- Gradient masking and smooth certification scroll animations.
- Responsive layouts across desktop, tablet and mobile devices.
- AI-powered virtual assistant with portfolio-specific knowledge.

## 04 / BATCOM — NOUMAN'S VIRTUAL ASSISTANT

BATCOM is an AI-powered virtual assistant that helps visitors explore my portfolio through natural conversation. Visitors can ask about my projects, skills, internships, achievements and professional background instead of searching through every section manually.

### Capabilities

- Powered by Google's Gemini 3.5 Flash Lite model.
- Integrated using the Vercel AI SDK.
- Streams AI-generated responses directly to the chat interface.
- Uses a dedicated knowledge base containing portfolio-specific information.
- Follows a custom system prompt that defines its personality, behavior and scope.
- Implements a 12-question usage limit to control API consumption.
- Keeps the Gemini API key on the server, away from client-side code.

### Architecture

```mermaid
flowchart LR
    A[Visitor] --> B[BATCOM Interface]
    B --> C[Next.js Chat API]
    D[Knowledge Base] --> C
    E[System Prompt] --> C
    C --> F[Gemini 3.5 Flash Lite]
    F --> C
    C -->|Streamed Response| B
    classDef dark fill:#111111,stroke:#b91c1c,color:#ffffff;
    class A,B,C,D,E,F dark;
```

BATCOM's static knowledge base is maintained separately from Sanity project content. Updating a project in Sanity does not automatically update BATCOM's knowledge unless dynamic retrieval is implemented.

The knowledge base can be updated through `src/lib/knowledge.ts`, while the assistant's behavior is controlled through `src/lib/systemPrompt.ts`.

## 05 / THE CONTENT VAULT — SANITY CMS

The Projects section is powered by Sanity CMS instead of a hardcoded project array. The embedded Sanity Studio provides an authenticated dashboard for managing and publishing project content.

### Project Schema

Each project contains:

- Project title
- Year
- External URL
- Preview image
- Project description
- Roles and contributions
- Display order

### Content Architecture

```mermaid
flowchart LR
    A[Sanity Studio] --> B[Sanity Content Lake]
    B -->|GROQ Query| C[Next.js Projects Section]
    B --> D[Sanity Image CDN]
    D --> C
    classDef dark fill:#111111,stroke:#b91c1c,color:#ffffff;
    class A,B,C,D dark;
```

### Adding a New Project

1. Navigate to `/studio`.
2. Sign in using an authorized Sanity account.
3. Select Projects from the dashboard.
4. Create a new project document.
5. Enter the project details and upload a preview image.
6. Configure the display order.
7. Publish the document.

Published content appears on the portfolio after fetching or cache refresh, without requiring a new code deployment.

## 06 / CASE FILES — PROJECT STRUCTURE

The following is a simplified representation of the application structure. Additional components, assets and configuration files may exist.

```text
portfolio-web/
├── public/
│   └── assets/
│       └── images/
│           └── red bat.png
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
├── package-lock.json
├── .env.local
├── .gitignore
└── README.md
```

| Location | Responsibility |
| :--- | :--- |
| `src/app` | Website pages, global layout and backend API routes. |
| `src/components` | Reusable interface sections and animations. |
| `src/lib` | Chatbot knowledge, system instructions and usage controls. |
| `src/sanity` | CMS schemas, client configuration and GROQ queries. |
| `public/assets/images` | Local artwork and visual assets. |
| `next.config.ts` | Next.js configuration, including permitted remote images. |
| `package.json` | Project dependencies and npm scripts. |
| `package-lock.json` | Locked dependency versions for consistent installations. |

## 07 / INITIALIZE THE SYSTEM

### Prerequisites

- Compatible Node.js version (24 LTS recommended)
- npm
- Git
- Sanity project
- Google Gemini API key

### Install Dependencies

Clone the repository, navigate to its root directory and install the required dependencies:

```bash
npm install
```

### Configure Environment Variables

Create a `.env.local` file in the root directory:

```dotenv
GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key
NEXT_PUBLIC_SANITY_PROJECT_ID=your_sanity_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

Use the exact environment variable names required by the project configuration. Add `NEXT_PUBLIC_SANITY_API_VERSION` if required by the Sanity configuration.

Never commit private API keys, authentication tokens or `.env.local` files to version control. The public Sanity project ID and dataset name are configuration values, not private credentials.

### Start the Development Server

```bash
npm run dev
```

| Local Endpoint | Purpose |
| :--- | :--- |
| http://localhost:3000 | Portfolio website |
| http://localhost:3000/studio | Sanity Studio |
| http://localhost:3000/api/chat | BATCOM chat API endpoint |

Allow `http://localhost:3000` in the Sanity project's CORS settings and enable credentials for Studio authentication.

Publish at least one project document to populate the Projects section.

### Production Build

Generate an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

### Available Commands

| Command | Description |
| :--- | :--- |
| `npm install` | Installs project dependencies. |
| `npm run dev` | Starts the local development server. |
| `npm run build` | Generates an optimized production build. |
| `npm run start` | Runs the production build locally. |

## 08 / DEPLOYMENT PROTOCOL

The application is designed for deployment on Vercel through a GitHub repository, with a custom domain registered through GoDaddy.

```mermaid
flowchart LR
    A[Local Development] --> B[GitHub Repository]
    B --> C[Vercel Deployment]
    D[GoDaddy DNS] --> C
    E[Sanity CMS] --> C
    F[Google Gemini API] --> C
    C --> G[nouman.in]
    classDef dark fill:#111111,stroke:#b91c1c,color:#ffffff;
    class A,B,C,D,E,F,G dark;
```

### Deployment Steps

1. Push the source code to GitHub, excluding `.env.local`.
2. Import the repository into Vercel using the Next.js framework preset.
3. Configure the required environment variables in Vercel.
4. Deploy the application.
5. Add the custom domain to the Vercel project.
6. Configure the DNS records supplied by Vercel through GoDaddy.
7. Add the production origin to Sanity CORS with credentials enabled for Studio authentication.
8. Verify HTTPS, project content loading and BATCOM responses.

### Production Environment

| Service | Responsibility |
| :--- | :--- |
| GitHub | Source code repository and version control. |
| Vercel | Application hosting and backend API execution. |
| GoDaddy | Domain registration and DNS management. |
| Sanity | Project content management and image delivery. |
| Google Gemini | AI-powered chatbot responses. |

**Live Website:** [nouman.in](https://nouman.in)

## 09 / OPEN CHANNEL

**Mohammed Nouman**

Information Technology undergraduate, software developer and six-time hackathon prize winner.

Interested in full-stack development, artificial intelligence, automation and building practical technology solutions. Actively involved in technical communities, collaborative development and competitive problem-solving.

<div align="center">
  <a href="https://nouman.in">
    <img src="https://img.shields.io/badge/PORTFOLIO-NOUMAN.IN-990000?style=for-the-badge&logo=vercel&logoColor=white&labelColor=111111" alt="Visit portfolio" />
  </a>
  <br />
  <br />
  <img src="https://img.shields.io/badge/END_OF_FILE-111111?style=for-the-badge" alt="End of file" />
  <p><i>Every project tells a story. Every line of code leaves a mark.</i></p>
</div>
