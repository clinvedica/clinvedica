import type { Metadata } from 'next';
import { AI_DATA_PATH } from '@/lib/ai-data';

export const metadata: Metadata = {
  title: 'Clinical Data for AI & Machine Learning',
  description:
    'Custom, de-identified clinical datasets for AI training and validation: digital pathology, medical imaging, clinical records, biomarker, treatment, and outcome data from India.',
  keywords: [
    'clinical AI training data',
    'oncology datasets India',
    'digital pathology data',
    'medical imaging datasets',
    'annotated clinical data',
  ],
  openGraph: {
    title: 'Clinical Data for AI & Machine Learning | Clin Vedica Life Sciences',
    description:
      'Custom, de-identified clinical datasets for AI training and validation, available on their own or linked to biospecimens.',
  },
  alternates: {
    canonical: AI_DATA_PATH,
  },
};

export default function AiDataLayout({ children }: { children: React.ReactNode }) {
  return children;
}
