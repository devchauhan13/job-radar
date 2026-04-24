import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { ClaudeService } from '../services/claudeService';
import { createError } from '../middleware/errorHandler';
import { UserProfile, UserPreferences } from '../utils/types';

const router = Router();

const profileSchema = z.object({
  name: z.string(),
  currentRole: z.string(),
  yearsOfExperience: z.number(),
  primarySkills: z.array(z.string()),
  secondarySkills: z.array(z.string()),
  companies: z.array(z.string()),
  targetRoles: z.array(z.string()),
  education: z.string().optional().default(''),
  achievements: z.array(z.string()).optional().default([]),
  summary: z.string().optional().default(''),
});

const preferencesSchema = z.object({
  workType: z.array(z.string()).min(1),
  locations: z.array(z.string()).min(1),
  expLevel: z.string(),
  minSalaryLPA: z.number().min(0).max(500),
});

const digestRequestSchema = z.object({
  profile: profileSchema,
  preferences: preferencesSchema,
});

router.post(
  '/generate/stream',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = digestRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        return next(createError(`Invalid request: ${parsed.error.message}`, 400));
      }

      const { profile, preferences } = parsed.data;

      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders();

      await ClaudeService.generateJobMatchesStream(
        profile as UserProfile,
        preferences as UserPreferences,
        (chunk: string) => {
          res.write(`data: ${JSON.stringify({ chunk })}\n\n`);
        },
        () => {
          res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
          res.end();
        }
      );
    } catch (err) {
      next(err);
    }
  }
);

router.post(
  '/generate',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = digestRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        return next(createError(`Invalid request: ${parsed.error.message}`, 400));
      }

      const { profile, preferences } = parsed.data;

      const jobs = await ClaudeService.parseJobMatches(
        profile as UserProfile,
        preferences as UserPreferences
      );

      res.json({
        success: true,
        jobs,
        generatedAt: new Date().toISOString(),
      });
    } catch (err) {
      next(err);
    }
  }
);

router.post(
  '/prompt',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = digestRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        return next(createError(`Invalid request: ${parsed.error.message}`, 400));
      }

      const { profile, preferences } = parsed.data;

      const promptText = await ClaudeService.generateAutomationPrompt(
        profile as UserProfile,
        preferences as UserPreferences
      );

      res.json({
        success: true,
        prompt: promptText,
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
