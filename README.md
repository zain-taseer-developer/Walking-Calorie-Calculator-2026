# WalkingCalorieCalc

WalkingCalorieCalc is a free online walking and fitness platform designed to help users estimate calories burned, calculate walking distance, track steps, understand walking pace, and explore various fitness metrics.

🌐 **Live Website:** https://www.walkingcaloriecalc.com/

## Features

- **Walking Calories Calculator** – Estimate calories burned based on weight, walking speed, and duration.
- **Steps to Miles Calculator** – Convert walking steps into distance.
- **Steps to Calories Calculator** – Estimate calories burned from walking steps.
- **Walking Pace Calculator** – Calculate walking pace and speed.
- **Walking Calories Burned Chart** – Explore calorie estimates based on weight, speed, and duration.
- **Treadmill Incline Calculator** – Estimate workout energy expenditure with incline adjustments.
- **Fitness Calculators** – Includes BMI, FFMI, TDEE, and other fitness tools.
- **Fitness Guides & Articles** – Explore educational content about walking, fitness, and physical activity.

## Calculation Methodology

WalkingCalorieCalc uses research-based calculation methods to provide useful fitness estimates.

Key references include:

- 2024 Adult Compendium of Physical Activities for MET values.
- ACSM equations for relevant walking and treadmill calculations.
- User inputs such as weight, duration, speed, incline, and terrain where applicable.

All calculated results are estimates and may vary depending on individual factors.

## Tech Stack

- **Next.js** – React framework
- **TypeScript** – Type-safe development
- **Tailwind CSS** – Styling
- **MDX** – Blog content management
- **Vitest** – Unit testing

## Project Structure

```text
app/              # Application pages and API routes
components/       # Reusable UI components
content/          # Blog posts and content
data/             # Project data files
lib/              # Utility functions and libraries
public/           # Static assets
scripts/          # Project scripts
site.config.ts    # Site configuration
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

Clone the repository and install the dependencies:

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
npm install
```

### Environment Setup

1. Copy `.env.example` to `.env.local`.
2. Add the required environment variable values.
3. Keep passwords, API keys, and other private credentials out of the repository.

### Run Locally

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check TypeScript types |
| `npm run test` | Run unit tests |

## Publishing a Blog Post

1. Create a new MDX file inside `content/blog/`.
2. Add the required frontmatter.
3. Write your article content.
4. Test the post locally.
5. Build and verify the project.

Example frontmatter:

```md
---
title: "Your Post Title"
slug: "your-post-slug"
description: "A short description of the article."
category: "Walking"
tags: ["walking", "fitness"]
---
```

## Contributing

Contributions, suggestions, bug reports, and feature improvements are welcome!

If you would like to help improve WalkingCalorieCalc:

1. Fork the repository.
2. Create a new branch for your changes.
3. Make your improvements.
4. Test your changes.
5. Submit a Pull Request with a clear explanation of your improvements.

All contributions will be reviewed before being merged.

Thank you for helping make WalkingCalorieCalc better!

## License & Copyright

Copyright (c) 2026 WalkingCalorieCalc.

The project owner retains copyright over the original source code, design, branding, and content.

Contributions are welcome through Pull Requests. Submission of a contribution does not automatically grant permission to reuse or redistribute the entire project.

No general open-source license is currently granted.
