import fs from 'node:fs';
// Load .env.local / .env for local scripts (on Vercel, variables are already in process.env)
for (const f of ['.env.local', '.env']) if (fs.existsSync(f)) process.loadEnvFile(f);
