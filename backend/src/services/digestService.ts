import nodemailer from 'nodemailer';
import { UserProfile, UserPreferences } from '../utils/types';
import { ClaudeService } from './claudeService';

export class DigestService {
  static async sendDailyDigestEmail(
    profile?: UserProfile,
    preferences?: UserPreferences
  ): Promise<void> {
    const p: UserProfile = profile || {
      name: 'Dev Singh Chauhan',
      currentRole: 'Senior Frontend Engineer',
      yearsOfExperience: 4,
      primarySkills: ['React', 'TypeScript', 'Redux', 'Ruby on Rails', 'Node.js'],
      secondarySkills: ['Angular', 'Jest', 'CI/CD', 'LLM Integration'],
      companies: ['UKG', 'Ecom Express'],
      targetRoles: ['Frontend Developer', 'Senior Software Engineer', 'Full-stack Developer'],
      education: 'B.Tech in AI/ML',
      achievements: [],
      summary: '',
    };

    const prefs: UserPreferences = preferences || {
      workType: 'Remote',
      locations: ['Remote', 'Gurugram, India', 'Noida, India'],
      expLevel: 'Mid-level (3-5 yrs)',
      minSalaryLPA: 25,
    };

    const jobs = await ClaudeService.parseJobMatches(p, prefs);
    const htmlContent = DigestService.buildEmailHtml(p, jobs);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Job Radar" <${process.env.SMTP_USER}>`,
      to: process.env.DIGEST_EMAIL,
      subject: `🎯 Job Radar — ${new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })} — ${jobs.length} matches found`,
      html: htmlContent,
    });
  }

  private static buildEmailHtml(profile: UserProfile, jobs: import('../utils/types').JobMatch[]): string {
    const bestMatches = jobs.filter(j => j.isBestMatch);
    const others = jobs.filter(j => !j.isBestMatch);

    const jobRow = (j: import('../utils/types').JobMatch) => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #eee;">
          <strong>${j.title}</strong><br>
          <span style="color:#666;">${j.company} · ${j.location} · ${j.workType}</span><br>
          <span style="color:#1a6ef5; font-size:12px;">${j.salary || 'Salary not listed'} · ${j.source} · ${j.postedAgo}</span><br>
          <em style="font-size:12px;color:#888;">${j.whyItMatches}</em>
        </td>
        <td style="padding:12px; text-align:center; border-bottom:1px solid #eee; white-space:nowrap;">
          <span style="font-size:20px; font-weight:700; color:#1a6ef5;">${j.matchScore.toFixed(1)}</span><span style="color:#999;">/10</span>
        </td>
        <td style="padding:12px; text-align:center; border-bottom:1px solid #eee;">
          <a href="${j.applyLink}" style="background:#1a6ef5;color:white;padding:6px 14px;border-radius:6px;text-decoration:none;font-size:12px;">Apply →</a>
        </td>
      </tr>`;

    return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Job Radar Daily Digest</title></head>
<body style="font-family: -apple-system, sans-serif; max-width:680px; margin:0 auto; padding:20px; color:#111;">
  <h1 style="font-size:24px; margin-bottom:4px;">🎯 Job Radar</h1>
  <p style="color:#666; margin-top:0;">Daily digest for <strong>${profile.name}</strong> · ${new Date().toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}</p>
  <hr style="border:none; border-top:1px solid #eee; margin:20px 0;">

  <h2 style="font-size:16px; color:#1a6ef5;">⭐ Best Matches (${bestMatches.length})</h2>
  <table style="width:100%; border-collapse:collapse;">
    ${bestMatches.map(jobRow).join('')}
  </table>

  ${others.length > 0 ? `
  <h2 style="font-size:16px; margin-top:24px;">Other Strong Matches (${others.length})</h2>
  <table style="width:100%; border-collapse:collapse;">
    ${others.map(jobRow).join('')}
  </table>` : ''}

  <hr style="border:none; border-top:1px solid #eee; margin:24px 0;">
  <p style="font-size:11px; color:#aaa; text-align:center;">Sent by Job Radar · Powered by Claude AI · Unsubscribe</p>
</body>
</html>`;
  }
}
