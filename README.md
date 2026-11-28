# Muhammad Asif — AI/ML Portfolio

A dark, responsive personal portfolio built with Next.js, TypeScript, Tailwind CSS v4, Framer Motion, and Lucide icons.

## 1. Requirements
- Node.js 20.9 or newer (Node 22 LTS recommended)
- Git
- GitHub account
- Vercel account for deployment

## 2. Run locally
Open this folder in VS Code / terminal:

```bash
npm install
npm run dev
```

Open http://localhost:3000

Create a production build before deployment:

```bash
npm run build
```

## 3. Personalize before publishing
Search `app/page.tsx` and update:
- Professional email is configured as `asifbaig7034@gmail.com`.
- Confirm degree title and internship details.
- Add direct GitHub repository links for each project when ready.
- Add project screenshots in `public/` and link them from project cards if desired.
- Verify all project descriptions and metrics before publishing.

In `app/layout.tsx`, replace `https://example.com` with your final domain after deployment.

## 4. Push to GitHub
Create an empty repository on GitHub, then run:

```bash
git init
git add .
git commit -m "Build AI/ML portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

## 5. Deploy to Vercel
1. Sign in at https://vercel.com
2. Choose **Add New → Project**.
3. Import your GitHub portfolio repository.
4. Keep the detected Next.js settings.
5. Click **Deploy**.
6. Vercel will provide a live `*.vercel.app` URL.

Every push to the connected main branch will trigger a new deployment.

## Notes
- This starter intentionally uses a placeholder email. Replace it before going live.
- Project cards currently point to your GitHub profile/repository where exact individual repository URLs were not confirmed.
- The portfolio does not claim unverified employment dates, client outcomes, or certifications.


## Project inventory used in the portfolio
Featured cards include ShopSync AI, Enterprise AI Assistant, RAG-Based Chatbot,
Customer Churn Prediction, Politician Face Classifier CNN, Real-Time Market
Predictor, Review Analysis, Emotion from Speech, EnergyCast AI, Placental Vessel
Segmentation, and EdgeVib.

The GitHub screenshot also shows these additional repositories:
- 23F-0053_ASIF_Assignment1
- cicd-python-app
- Automation_Using_Makefile12
- Automation_Using_Makefile
- Data_versioning-DVC
- mlops-docker-assignment
- Automation_Using_Makefile1
- git-learning
- AI-DELIVERABLE
- ShopSyncAI_1

Repository names alone do not confirm technical details. Review each repository
README and update project descriptions, screenshots, ownership, and exact links
before using the portfolio as a public professional profile. The two `Dahi-7`
repository links are kept under that GitHub owner as shown in the supplied
screenshot.


## Resume
The uploaded resume is served at `/Muhammad_Asif_Resume.pdf` and linked from the hero and contact sections.
