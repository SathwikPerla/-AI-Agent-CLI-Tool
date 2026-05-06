# AI Agent CLI Tool

A conversational CLI agent — similar to how Cursor or Windsurf work — where you chat with an AI directly in the terminal. The agent reasons through your instruction step by step, takes real actions on your machine, and produces working output files.

---

## Demo

> Run the agent, give it a natural language instruction, and watch it think, plan, and build.

```
You: Clone the Scaler Academy website in a folder named scaler_clone

STARTING STEP ....
{ step: 'START', content: 'User wants me to clone the Scaler Academy website' }

THINKING .....
{ step: 'THINK', content: 'I need to create a folder first, then HTML, CSS and JS files one by one' }

TOOL calling ....
calling executeCommand
OBSERVE: Done

THINKING .....
{ step: 'THINK', content: 'Now I will create index.html with a full Scaler-like layout' }

TOOL calling ....
calling writeFile
OBSERVE: Created scaler_clone/index.html

...

OUTPUT
{ step: 'OUTPUT', content: 'Scaler Academy website cloned successfully!' }
```

---

## How It Works

The agent follows a strict reasoning loop inspired by ReAct (Reasoning + Acting):

```
START → THINK → TOOL → OBSERVE → THINK → TOOL → OBSERVE → ... → OUTPUT
```

| Step | Who | Description |
|------|-----|-------------|
| `START` | Agent | Acknowledges the user's instruction |
| `THINK` | Agent | Breaks the problem down, plans next action |
| `TOOL` | Agent | Calls a tool with arguments |
| `OBSERVE` | System | Returns the tool's result back to the agent |
| `OUTPUT` | Agent | Final answer after all steps are complete |

Every response from the agent is a single JSON object:

```json
{ "step": "TOOL", "content": "Creating folder", "tool_name": "executeCommand", "tool_args": "mkdir -p scaler_clone" }
```

The agent never skips ahead — it waits for the `OBSERVE` result after every `TOOL` call before deciding what to do next.

---

## Features

- **Conversational CLI** — type your instruction in plain English
- **Autonomous reasoning loop** — the agent thinks through the problem across multiple steps
- **Real file creation** — generates actual HTML, CSS, and JS files on your machine
- **Tool use** — runs shell commands and writes files as part of its workflow
- **Error recovery** — automatically retries on invalid JSON responses (up to 3 times)
- **Scaler website clone** — produces a responsive webpage with navbar, hero section, courses cards, and footer

---

## Project Structure

```
AI-AgentCLITool/
├── index.js          # Main agent — reasoning loop, tools, Claude API
├── package.json
├── .env              # API key (not committed)
├── .gitignore
└── scaler_clone/     # Generated output (created by the agent)
    ├── index.html
    ├── styles.css
    └── script.js
```

---

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/AI-AgentCLITool.git
cd AI-AgentCLITool
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your API key

Create a `.env` file in the root:

```
CLAUDE_API_KEY=your_anthropic_api_key_here
```

Get your key from [console.anthropic.com](https://console.anthropic.com).

### 4. Run the agent

```bash
node index.js
```

You'll see a prompt:

```
You:
```

Type your instruction, for example:

```
Clone the Scaler Academy website in a folder named scaler_clone
```

The agent will reason through it step by step and create the files automatically.

---

## Tools Available

| Tool | Description | Example |
|------|-------------|---------|
| `executeCommand` | Runs any Linux/Unix shell command | `mkdir -p scaler_clone` |
| `writeFile` | Writes content to a file on disk | `scaler_clone/index.html\|<html>...` |

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Node.js | Runtime |
| `@anthropic-ai/sdk` | Claude AI API (Haiku 4.5 model) |
| `dotenv` | Environment variable management |
| `readline` | CLI input from terminal |
| `fs` / `child_process` | File writing and shell command execution |

---

## Output — Scaler Clone

The generated `scaler_clone/` folder contains a fully working webpage:

- **`index.html`** — Full page structure: navbar, hero, courses section, footer
- **`styles.css`** — Responsive design using Scaler's blue `#1F41CB` color scheme
- **`script.js`** — Smooth scrolling, hover effects, interactive buttons

Open it in a browser:

```bash
open scaler_clone/index.html
```

---

## Marking Criteria

| Criterion | Marks | Status |
|-----------|-------|--------|
| GitHub Repository | 2 | Submit repo link |
| YouTube Demo Video | 2 | Record 2-3 min demo |
| Agent Loop & Reasoning | 2 | START → THINK → TOOL → OBSERVE → OUTPUT |
| Quality of Cloned Website | 2 | Header, Hero, Footer matching Scaler |
| Code Quality & Documentation | 2 | Clean code, this README |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `CLAUDE_API_KEY` | Your Anthropic API key from console.anthropic.com |

> Never commit your `.env` file. It is listed in `.gitignore`.
