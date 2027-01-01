# Edushare

Edushare is a playful quiz app for creating, discovering, and playing learning quizzes.

## Features

- Browse community quiz examples and see each quiz's difficulty.
- Create quizzes with multiple-choice, true/false, select-all-that-apply, and short-answer questions.
- Add an image to a question; images are resized for faster loading and included when you share the quiz.
- Play at your own pace: correct answers earn 500–1,000 points based on response speed; incorrect answers earn no points.
- Enjoy a colorful game-night interface with bold answer choices, quick feedback, and score celebrations.
- Share any quiz to other apps with your device's share sheet, or copy a portable quiz link that recipients can open and play.
- Browse learner stories, read full posts, and create your own learning story.
- Save quizzes and keep your quizzes, stories, points, and play history in this browser.
- Add a colorful language dropdown immediately beside the existing "Create a quiz" button in the topbar.
Support these 12 languages:
English
Khmer
Chinese (Simplified)
Japanese
Korean
French
Spanish
Vietnamese
German
Russian
Indonesian
Hindi
## Run locally

Serve this directory with any static web server, then open the served `index.html`. No build step or package installation is needed.

Quiz content, learner stories, and scores are stored in browser `localStorage`; there is no automatic account or cross-device sync. The community quizzes and stories shown by default are examples.

Shared quiz links contain a copy of the quiz data, so recipients can open and play them without access to the creator's browser storage. Use the quiz's share button to open your device's share sheet or copy a link to paste into another app.

## Publish

The GitHub Pages site is configured to serve the repository's `main` branch from its root directory.
