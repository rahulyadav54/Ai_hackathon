
'use server';
/**
 * @fileOverview Flow for generating a study guide from text, now including important questions and answers.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StudyGuideInputSchema = z.object({
  content: z.string().describe('The content to summarize into a study guide.'),
});

const StudyGuideOutputSchema = z.object({
  title: z.string().describe('Title of the study guide.'),
  summary: z.string().describe('A high-level overview of the material.'),
  keyPoints: z.array(z.string()).describe('Main takeaways.'),
  vocabulary: z.array(z.object({
    word: z.string(),
    definition: z.string()
  })).describe('Key vocabulary terms.'),
  studyQuestions: z.array(z.object({
    question: z.string(),
    answer: z.string()
  })).describe('Important questions and their corresponding answers to test understanding.'),
  error: z.string().optional()
});

export type StudyGuideOutput = z.infer<typeof StudyGuideOutputSchema>;

const studyGuidePrompt = ai.definePrompt({
  name: 'studyGuidePrompt',
  input: { schema: StudyGuideInputSchema },
  output: { schema: StudyGuideOutputSchema },
  prompt: `Create a comprehensive study guide for the following text. 
  Include:
  1. A high-level summary.
  2. A list of bulleted key points (main takeaways).
  3. A glossary of important vocabulary terms.
  4. A list of at least 5 important "Important Questions" with their "Detailed Answers" that a student should know after reading this material.

  Text:
  {{{content}}}`,
});

export async function generateStudyGuide(input: z.infer<typeof StudyGuideInputSchema>): Promise<StudyGuideOutput> {
  try {
    const { output } = await studyGuidePrompt(input);
    if (!output) {
      return { 
        title: "", 
        summary: "", 
        keyPoints: [], 
        vocabulary: [], 
        studyQuestions: [], 
        error: "Failed to generate study guide. AI returned empty output." 
      };
    }
    return output;
  } catch (error: any) {
    console.error("Study Guide Flow Error:", error);
    return { 
      title: "", 
      summary: "", 
      keyPoints: [], 
      vocabulary: [], 
      studyQuestions: [], 
      error: error.message || "Failed to generate study guide due to an internal AI error." 
    };
  }
}
