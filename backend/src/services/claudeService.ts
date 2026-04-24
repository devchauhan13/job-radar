import Anthropic from '@anthropic-ai/sdk';
import { UserProfile, UserPreferences, JobMatch } from '../utils/types';

function getClient() {
  return new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });
}

const MODEL = 'claude-sonnet-4-5';

export class ClaudeService {
  static async extractProfile(resumeText: string): Promise<UserProfile> {
    const message = await getClient().messages.create({
      model: MODEL,
      max_tokens: 1500,
      messages: [
        {
          role: 'user',
          content: `You are a resume parser. Extract a structured JSON profile from this resume text.

Return ONLY valid JSON — no markdown, no explanation, no backticks.

Required JSON shape:
{
  "name": "Full Name",
  "currentRole": "Job title",
  "yearsOfExperience": 4,
  "primarySkills": ["React", "TypeScript"],
  "secondarySkills": ["Jest", "CI/CD"],
  "companies": ["Company A", "Company B"],
  "targetRoles": ["Frontend Developer", "Senior Software Engineer"],
  "education": "B.Tech in AI/ML — Galgotias University",
  "achievements": ["IEEE paper", "300+ DSA problems"],
  "summary": "One paragraph professional summary"
}

Rules:
- primarySkills: top 6-10 most prominent technical skills
- secondarySkills: remaining tools, frameworks, soft skills
- targetRoles: infer 3-4 roles this person is a strong fit for
- yearsOfExperience: total professional years (integer)

Resume text:
---
${resumeText}
---`,
        },
      ],
    });

    const raw = message.content[0].type === 'text' ? message.content[0].text : '';

    try {
      const profile = JSON.parse(raw) as UserProfile;
      return profile;
    } catch {
      const cleaned = raw.replace(/```json|```/g, '').trim();
      return JSON.parse(cleaned) as UserProfile;
    }
  }

  static async generateJobMatchesStream(
    profile: UserProfile,
    preferences: UserPreferences,
    onChunk: (chunk: string) => void,
    onDone: () => void
  ): Promise<void> {
    const prompt = buildJobSearchPrompt(profile, preferences);

    const stream = await getClient().messages.stream({
      model: MODEL,
      max_tokens: 3000,
      messages: [{ role: 'user', content: prompt }],
    });

    for await (const chunk of stream) {
      if (
        chunk.type === 'content_block_delta' &&
        chunk.delta.type === 'text_delta'
      ) {
        onChunk(chunk.delta.text);
      }
    }

    onDone();
  }

  static async generateAutomationPrompt(
    profile: UserProfile,
    preferences: UserPreferences
  ): Promise<string> {
    const message = await getClient().messages.create({
      model: MODEL,
      max_tokens: 1500,
      messages: [
        {
          role: 'user',
          content: `Generate a concise, copy-pasteable daily job search automation prompt for this profile.
The prompt should be usable with any AI assistant (ChatGPT, Claude, Perplexity) or automation tool.

Profile:
${JSON.stringify(profile, null, 2)}

Preferences:
${JSON.stringify(preferences, null, 2)}

Format it as a plain text prompt (no JSON, no markdown headers). Include:
- Objective
- Profile summary (skills, experience)
- Search sources (LinkedIn, Indeed, Naukri, Wellfound, Twitter/X)
- Target roles
- Locations & work type
- Strict filters (last 24h, no internships, etc.)
- Evaluation criteria (skill match, company type, salary)
- Output format (scored list with title, company, location, salary, match score/10, reason, link)
- Priority boosts for product companies and AI-first startups`,
        },
      ],
    });

    return message.content[0].type === 'text' ? message.content[0].text : '';
  }

  static async parseJobMatches(
    profile: UserProfile,
    preferences: UserPreferences
  ): Promise<JobMatch[]> {
    const prompt = buildJobSearchPrompt(profile, preferences, true);

    const message = await getClient().messages.create({
      model: MODEL,
      max_tokens: 3000,
      messages: [{ role: 'user', content: prompt }],
    });

    const raw = message.content[0].type === 'text' ? message.content[0].text : '[]';

    try {
      return JSON.parse(raw) as JobMatch[];
    } catch {
      const cleaned = raw.replace(/```json|```/g, '').trim();
      try {
        return JSON.parse(cleaned) as JobMatch[];
      } catch {
        return [];
      }
    }
  }
}

function buildJobSearchPrompt(
  profile: UserProfile,
  preferences: UserPreferences,
  jsonMode = false
): string {
  const { primarySkills, secondarySkills, yearsOfExperience, targetRoles, name } = profile;
  const { workType, locations, expLevel, minSalaryLPA } = preferences;

  const skillsStr = [...primarySkills, ...secondarySkills.slice(0, 4)].join(', ');
  const rolesStr = targetRoles.join(', ');
  const locsStr = locations.join(', ');
  const workTypeStr = Array.isArray(workType) ? workType.join(', ') : workType;

  if (jsonMode) {
    return `You are a job market expert. Generate realistic job opportunities for this candidate.
Return ONLY a JSON array — no markdown, no explanation.

Candidate: ${name}
Skills: ${skillsStr}
Experience: ${yearsOfExperience} years (${expLevel})
Target roles: ${rolesStr}
Locations: ${locsStr}
Work type: ${workTypeStr}
Min salary: ${minSalaryLPA} LPA

Return an array of 8-10 job objects, each shaped like:
{
  "title": "Senior Frontend Engineer",
  "company": "Razorpay",
  "location": "Gurugram",
  "workType": "Hybrid",
  "salary": "30-42 LPA",
  "source": "LinkedIn",
  "postedAgo": "3h ago",
  "matchScore": 9.2,
  "isBestMatch": true,
  "whyItMatches": "React + TypeScript stack, fintech product...",
  "applyLink": "https://linkedin.com/jobs"
}

Rules:
- matchScore: 0-10, based on skill overlap, role alignment, location match, company type
- isBestMatch: true for top 3 only
- Use realistic Indian companies (Razorpay, Groww, CRED, Setu, Meesho, Zepto, PhonePe, Zerodha, Innovaccer, etc.)
- Mix of LinkedIn, Naukri, Wellfound, Indeed sources
- Prioritize product-based and AI-first companies`;
  }

  return `You are a senior tech recruiter helping ${name} find the best job opportunities.

Their profile:
- Primary Skills: ${skillsStr}
- ${yearsOfExperience} years of experience (${expLevel})
- Target roles: ${rolesStr}
- Preferred locations: ${locsStr}
- Work type: ${workTypeStr}
- Minimum salary: ${minSalaryLPA} LPA

Find and present the best job opportunities from LinkedIn, Naukri, Wellfound, Indeed, and company career pages.
Focus on product-based companies and AI-first startups in India.

For each job, provide:
- Role title and company
- Location & work type
- Estimated salary range
- Source platform
- Posted timeframe
- Match score out of 10
- One-line reason why it fits their profile
- Application link

Mark top 3 as "Best Match". Present in a clean structured format.
If salary is unavailable, infer from company stage and role level.
Prioritize: Razorpay, Groww, CRED, Zepto, PhonePe, Setu, Meesho, Khatabook, Innovaccer, and similar Indian tech companies.`;
}
