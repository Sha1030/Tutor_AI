import { config } from 'dotenv';
config();

import '@/ai/flows/predict-student-performance.ts';
import '@/ai/flows/generate-learning-path.ts';
import '@/ai/flows/generate-personalized-recommendations.ts';