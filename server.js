const express = require('express');
const multer = require('multer');
const path = require('path');
const app = express();

const PORT = 3000;
const storage = multer.memoryStorage();
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const FIREWORKS_API_KEY = 'fw_BcGDbHQYBdpWEsKPgxezrk';
const FIREWORKS_MODEL = 'accounts/fireworks/models/glm-5';
const FIREWORKS_URL = 'https://api.fireworks.ai/inference/v1/chat/completions';

function readUploadedFiles(files) {
  if (!files || files.length === 0) return '';
  return files.map(f => {
    return `--- FILE: ${f.originalname} ---\n${f.buffer.toString('utf-8')}\n--- END FILE ---`;
  }).join('\n\n');
}

const categoryLabels = {
  website: 'Website / Web Application',
  game: 'Game (multiplayer or client-server)',
  mobile: 'Mobile Application',
  desktop: 'Desktop Application',
  api: 'API / Microservice',
  iot: 'IoT / Embedded System'
};

// Robust JSON extraction: finds the first valid JSON array in any text
function extractJsonArray(text) {
  if (!text || !text.trim()) return null;

  // Try 1: Direct parse (ideal case)
  try {
    const parsed = JSON.parse(text.trim());
    if (Array.isArray(parsed)) return parsed;
    if (parsed && typeof parsed === 'object') {
      // Maybe { "vulnerabilities": [...] } wrapper
      for (const key of Object.keys(parsed)) {
        if (Array.isArray(parsed[key])) return parsed[key];
      }
      return [parsed];
    }
  } catch {}

  // Try 2: Extract from markdown code block
  const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeBlockMatch) {
    try {
      const parsed = JSON.parse(codeBlockMatch[1].trim());
      if (Array.isArray(parsed)) return parsed;
      if (parsed && typeof parsed === 'object') return [parsed];
    } catch {}
  }

  // Try 3: Find first [ ... ] bracket pair in the text
  const firstBracket = text.indexOf('[');
  if (firstBracket !== -1) {
    let depth = 0;
    let start = firstBracket;
    for (let i = firstBracket; i < text.length; i++) {
      if (text[i] === '[') depth++;
      if (text[i] === ']') depth--;
      if (depth === 0) {
        const candidate = text.substring(start, i + 1);
        try {
          const parsed = JSON.parse(candidate);
          if (Array.isArray(parsed)) return parsed;
        } catch {}
        break;
      }
    }
  }

  // Try 4: Find first { ... } and wrap as array
  const firstBrace = text.indexOf('{');
  if (firstBrace !== -1) {
    let depth = 0;
    let start = firstBrace;
    for (let i = firstBrace; i < text.length; i++) {
      if (text[i] === '{') depth++;
      if (text[i] === '}') depth--;
      if (depth === 0) {
        const candidate = text.substring(start, i + 1);
        try {
          const parsed = JSON.parse(candidate);
          if (parsed && typeof parsed === 'object') return [parsed];
        } catch {}
        break;
      }
    }
  }

  return null;
}

app.post('/api/analyze',
  upload.fields([
    { name: 'clientFiles', maxCount: 50 },
    { name: 'serverFiles', maxCount: 50 }
  ]),
  async (req, res) => {
    let clientCode = req.body.clientCode || '';
    let serverCode = req.body.serverCode || '';
    const category = req.body.category || 'website';
    const comments = req.body.comments || '';
    const lang = req.body.lang || 'en';

    if (req.files) {
      if (req.files.clientFiles) clientCode = readUploadedFiles(req.files.clientFiles);
      if (req.files.serverFiles) serverCode = readUploadedFiles(req.files.serverFiles);
    }

    if (!clientCode && !serverCode) {
      return res.status(400).json({ error: 'Please provide code via text or file upload.' });
    }

    const catLabel = categoryLabels[category] || category;

    // Advanced System Prompt: Let the AI "think" (reason) inside the JSON object to make it smart again
    const systemPrompt = `Act as an elite senior security and systems researcher. You are auditing a ${catLabel} project.
Analyze the provided code snippet(s) (Client and/or Server). Focus strictly on logic flaws, missing access controls, implicit trust in client data, input validation failures, and exploitable business logic.

You MUST format your entire response as a single, valid JSON object.
Use the following JSON structure exactly:
{
  "reasoning": "First, write a detailed step-by-step analysis here. Think like a hacker. How does the data flow? What happens if the client sends unexpected data, negative numbers, or tries to spoof another user? Explain exactly why the code is vulnerable or safe.",
  "vulnerabilities": [
    {
      "name": "short vulnerability name",
      "type": "category like Logic Flaw/Input Validation/Trust Boundary Violation/Data Exposure",
      "description": "highly technical explanation of the flaw and how an attacker exploits it",
      "severity": "Critical/High/Medium",
      "impact": "real-world consequence (e.g., 'Attacker can steal funds by sending a negative amount')",
      "recommendations": ["practical text fix 1", "practical text fix 2"]
    }
  ]
}

IMPORTANT RULES:
1. Try your absolute hardest to find logic flaws. The user is specifically testing your ability to find complex trust/logic issues between Client and Server.
2. If the code is genuinely 100% secure after deep analysis, return an empty array for vulnerabilities: "vulnerabilities": []
3. DO NOT output any text, markdown, or explanations outside the JSON object.
4. "recommendations" must be plain text instructions ONLY, NEVER code.`;

    let userPrompt = 'Analyze this code:\n\n';
    if (clientCode) userPrompt += `CLIENT:\n${clientCode}\n\n`;
    if (serverCode) userPrompt += `SERVER:\n${serverCode}\n\n`;
    if (comments) userPrompt += `Context: ${comments}\n`;

    try {
      const response = await fetch(FIREWORKS_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${FIREWORKS_API_KEY}`
        },
        body: JSON.stringify({
          model: FIREWORKS_MODEL,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          temperature: 0.35,
          max_tokens: 4096,
          response_format: { type: 'json_object' }
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Fireworks API error:', response.status, errorText);
        return res.status(502).json({ error: `AI service returned status ${response.status}`, details: errorText });
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || '';
      console.log('AI response length:', content.length, 'chars');

      // Parse the JSON object and extract the vulnerabilities array
      let vulnerabilities = null;
      try {
        const parsed = JSON.parse(content);
        if (parsed && parsed.vulnerabilities && Array.isArray(parsed.vulnerabilities)) {
          vulnerabilities = parsed.vulnerabilities;
          console.log('AI Reasoning (Hidden from UI):', parsed.reasoning || 'None');
        } else {
          vulnerabilities = extractJsonArray(content);
        }
      } catch (e) {
        vulnerabilities = extractJsonArray(content);
      }

      // Validate structure - ensure each item has required fields
      if (vulnerabilities && vulnerabilities.length > 0) {
        vulnerabilities = vulnerabilities.filter(v => v && typeof v === 'object' && v.name);
        // Ensure recommendations is always an array
        vulnerabilities = vulnerabilities.map(v => ({
          ...v,
          recommendations: Array.isArray(v.recommendations)
            ? v.recommendations
            : (v.fix ? [v.fix] : v.recommendations ? [v.recommendations] : [])
        }));
      }

      res.json({ vulnerabilities: vulnerabilities || [], raw: content });

    } catch (err) {
      console.error('Server error:', err);
      res.status(500).json({ error: 'Internal server error', details: err.message });
    }
  }
);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`CodeFlow Diagnostic Center running at http://localhost:${PORT}`);
});
