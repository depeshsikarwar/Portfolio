# Customization Guide

All portfolio content is centralized in `src/config/` so you can update your site without editing UI components.

## 1. Personal Details & Links (`src/config/portfolio.ts`)

Update `PORTFOLIO_CONFIG`:
- `name`, `monogram`, `headline`, `subheadline`, `tagline`, `location`
- `socials.email`: Add your email address to enable the email link and copy-email button in the Contact section.
- `socials.resumeUrl`: Place a PDF in `public/resume/` (e.g. `/resume/Depesh_Sikarwar_Resume.pdf`) and set `resumeUrl` to enable Resume buttons.
- `education`: Fill `institution`, `expectedGraduation`, and `academicDetails` when ready.

## 2. Projects (`src/config/projects.ts`)

Add or edit entries in `PROJECTS`. Set `screenshotUrl` to a path in `public/images/` (e.g. `/images/interviewpilot.png`) to replace the schematic preview with a real screenshot.

## 3. Skills, Achievements & Open Source

- `src/config/skills.ts` — Edit `SKILL_CATEGORIES`.
- `src/config/achievements.ts` — Add verified handles/URLs to `COMPETITIVE_PLATFORMS`.
- `src/config/opensource.ts` — Update `VERIFIED_CONTRIBUTIONS` and `OPEN_SOURCE_REPOS`.
