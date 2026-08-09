# Integrate GitHub Portfolio Assets

## Goal
Replace the placeholder contact details and generated portrait with the real materials from the public GitHub repo, and enrich the site copy using only the verified resume / profile / certificate content.

## What I will do

1. **Contact details**
   - Update email, LinkedIn, phone, and location in `src/data/profile.ts` using the values from the resume and profile PDFs.
   - Add a LinkedIn profile link to the header/footer and contact page.

2. **Portrait**
   - Copy the downloaded `profile.svg` into the project as the hero portrait.
   - Swap the placeholder hero image/avatar for the SVG, keeping the existing responsive layout.

3. **Professional content**
   - Refresh the executive summary in `profile.ts` to match the profile PDF summary.
   - Add the two awards discovered in the certificates PDF:
     - Exceptional and Professional Performance – 2025 (Simfer Infrastructure)
     - Outstanding Expatriate Employee Award – 2024 (China Railway 18th Bureau)
   - Add more detailed, project-specific bullets to the case studies where the resume/profile provides additional verified facts (earthworks volumes, tunnel length, bridge counts, etc.) without inventing outcomes.

4. **Resume / CV download**
   - Add the resume PDF as a downloadable asset.
   - Place a "Download CV" button in the hero and/or contact section.

5. **Verification**
   - Run the type-checker.
   - Check the preview for correct portrait rendering, working links, and no layout breakage.

## What I will not do
- Invent clients, metrics, or outcomes not supported by the supplied documents.
- Change the overall design direction or colour palette without approval.
- Publish the site automatically.
