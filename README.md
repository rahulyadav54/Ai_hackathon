
# SmartRead AI Tutor 🚀

SmartRead AI is an advanced reading comprehension and adaptive learning platform. It transforms static text and PDF documents into interactive, personalized learning experiences using Google's Gemini AI.

## ✨ Features

- **No Login Barrier**: Automatically starts an anonymous session for instant access.
- **AI Question Generation**: Automatically creates MCQs, Short Answer, True/False, and Fill-in-the-blank questions.
- **Customizable Assessments**: Set your own **Timer** and **Total Marks** before starting.
- **Semantic Answer Evaluation**: Uses Gemini AI to understand the meaning of student answers.
- **AI Study Tutor**: A persistent conversational assistant that helps explain complex concepts.
- **Study Tools**: Generates comprehensive Study Guides and Flashcard sets automatically.

## 🚀 Deployment to Vercel

To deploy this project to Vercel:

1. **Environment Variables**: 
   Add `GOOGLE_GENAI_API_KEY` with your Gemini key from [Google AI Studio](https://aistudio.google.com/).

2. **Firebase Configuration**:
   The app is pre-configured to connect to the `ramiyaa-ff272` project.

## ⚠️ Troubleshooting AI Generation

If you see a "Generation failed" error:
1. Ensure your `GOOGLE_GENAI_API_KEY` is correctly set in Vercel.
2. Check that the Gemini API has quota available in [Google AI Studio](https://aistudio.google.com/).
3. Ensure the text you are pasting is at least 100 words for the best results.

## ⚠️ Troubleshooting Firestore Permissions

If data isn't saving:
1. Ensure your Firestore security rules are deployed to allow authenticated users (anonymous users are considered authenticated).
2. The rules should look like:
   ```rules
   match /users/{userId} {
     allow read, write: if request.auth != null && request.auth.uid == userId;
   }
   ```
