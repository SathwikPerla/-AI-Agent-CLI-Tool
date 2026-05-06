import "dotenv/config";
import Anthropic from "@anthropic-ai/sdk";
import { exec } from "child_process";
import fs from "fs";
import readline from "readline";

// -------- TOOLS --------

async function executeCommand(cmd = "") {
  return new Promise((res) => {
    exec(cmd, (error, data) => {
      if (error) return res(error.message);
      res(data || "Done");
    });
  });
}

async function writeFile(args = "") {
  // args format: "filepath|content"
  const sepIndex = args.indexOf("|");
  if (sepIndex === -1) return "Error: invalid args format. Use filepath|content";
  const filePath = args.substring(0, sepIndex).trim();
  const content = args.substring(sepIndex + 1);
  const dir = filePath.split("/").slice(0, -1).join("/");
  if (dir) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, content);
  return `Created ${filePath}`;
}

const anthropic = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

const tool_map = {
  executeCommand,
  writeFile,
};

// -------- MAIN --------

async function main() {
  const system_prompt = `
  You are an AI Assistant who works on START, THINK, TOOL, OBSERVE and OUTPUT format.
  You will be responsible to break down the major problem into smaller problems.
  You will be doing multiple thinking steps before providing any output.
  You will be having access of some tools that you can use.

  Tools :
  1. executeCommand(cmd : string) : This tool executes linux/unix commands inside the machine of user.
  2. writeFile(args : string) : This tool writes a file. Pass args as "filepath|content" where content is the full file text.

  Rules :
  1. You will always follow the JSON format - output ONLY a single JSON object, no markdown, no extra text
  2. You will be doing one step at a time and wait for previous step to be completed
  3. You will always do multiple thinking steps before producing any output.
  4. After every TOOL step wait for the OBSERVE step.
  5. Always include THINK steps before TOOL.

  Output format :
  { "step" : "START | THINK | TOOL | OBSERVE | OUTPUT" , "content" : "string" , "tool_name" : "string" , "tool_args" : "string" }

  Example :
  user : Clone the Scaler Academy website
  assistant : { "step" : "START" , "content" : "User wants me to clone the Scaler Academy website" }
  assistant : { "step" : "THINK" , "content" : "I need to first create a folder, then HTML, CSS and JS files" }
  assistant : { "step" : "TOOL" , "tool_name" : "executeCommand" , "tool_args" : "mkdir -p scaler_clone" }
  developer : { "step" : "OBSERVE" , "content" : "Done" }
  assistant : { "step" : "THINK" , "content" : "Now I will create index.html with a full Scaler-like layout" }
  assistant : { "step" : "TOOL" , "tool_name" : "writeFile" , "tool_args" : "scaler_clone/index.html|<!DOCTYPE html><html>...</html>" }
  developer : { "step" : "OBSERVE" , "content" : "Created scaler_clone/index.html" }
  assistant : { "step" : "OUTPUT" , "content" : "Scaler Academy website cloned successfully!" }

  When cloning the Scaler Academy website the output files must include:
  - Navbar with Scaler logo, nav links (Courses, About, Blog), Login button
  - Hero section with bold headline, subheadline, and a CTA button
  - Courses/features section with cards
  - Footer with links and copyright
  - Use Scaler colors: blue #1F41CB, white background, clean modern design
  - CSS must be fully responsive
  - JS must add smooth scroll and basic interactivity
  `;

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  rl.question("You: ", async (userInput) => {
    rl.close();

    const messages = [{ role: "user", content: userInput }];
    let retries = 0;
    const MAX_RETRIES = 3;

    while (true) {
      const response = await anthropic.messages.create({
        model: "claude-haiku-4-5",
        max_tokens: 4096,
        system: system_prompt,
        messages,
      });

      const raw = response.content?.map((b) => b.text || "").join("") || "";

      if (!raw.trim()) {
        messages.push({ role: "user", content: JSON.stringify({ step: "OBSERVE", content: "continue" }) });
        continue;
      }

      let parsed;
      try {
        const clean = raw.trim().replace(/^```json|^```|```$/gm, "").trim();
        parsed = JSON.parse(clean);
        retries = 0;
      } catch {
        retries++;
        if (retries >= MAX_RETRIES) {
          console.log("Too many JSON errors, stopping.");
          break;
        }
        messages.push({ role: "user", content: JSON.stringify({ step: "OBSERVE", content: "Output was not valid JSON. Respond with a single JSON object only." }) });
        continue;
      }

      if (parsed.step === "START") {
        console.log("\nSTARTING STEP ....\n");
        console.log(parsed);
        messages.push({ role: "assistant", content: JSON.stringify(parsed) });

      } else if (parsed.step === "THINK") {
        console.log("\nTHINKING .....\n");
        console.log(parsed);
        messages.push({ role: "assistant", content: JSON.stringify(parsed) });

      } else if (parsed.step === "TOOL") {
        console.log("\nTOOL calling ....\n");
        console.log(`calling ${parsed.tool_name}`);
        messages.push({ role: "assistant", content: JSON.stringify(parsed) });

        if (!tool_map[parsed.tool_name]) {
          messages.push({
            role: "user",
            content: JSON.stringify({ step: "OBSERVE", content: "This tool is not available" }),
          });
        } else {
          const data = await tool_map[parsed.tool_name](parsed.tool_args);
          console.log("OBSERVE:", data);
          messages.push({
            role: "user",
            content: JSON.stringify({ step: "OBSERVE", content: data }),
          });
        }

      } else if (parsed.step === "OUTPUT") {
        console.log("\nOUTPUT");
        console.log(parsed);
        break;

      } else {
        messages.push({ role: "assistant", content: JSON.stringify(parsed) });
        messages.push({ role: "user", content: JSON.stringify({ step: "OBSERVE", content: "continue" }) });
      }
    }
  });
}

main();
