'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight, FiDatabase } from 'react-icons/fi';
import { AI_DATA_PATH, aiDataModalities } from '@/lib/ai-data';

export function AiDataCallout() {
  return (
    <div className="mt-12 flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl bg-gradient-to-br from-primary-50 to-teal-50 p-6 md:p-8">
      <div className="max-w-2xl">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Pair Your Samples with AI-Ready Data</h2>
        <p className="text-gray-700 leading-relaxed">
          We can link these biospecimens to de-identified clinical, pathology, imaging, and outcome data for AI
          training and validation.
        </p>
      </div>
      <Link
        href={AI_DATA_PATH}
        className="group inline-flex shrink-0 items-center justify-center px-6 py-3 rounded-lg bg-white border border-primary-600 text-primary-600 font-semibold hover:bg-primary-50 transition-colors"
      >
        Explore AI Data Services
        <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
}

type AiDataSectionProps = {
  title?: string;
  description?: string;
  className?: string;
};

export default function AiDataSection({
  title = 'Clinical Data for AI & Machine Learning',
  description = 'Alongside biospecimens, Clin Vedica builds custom clinical datasets for training and validating AI models. Each dataset is de-identified, structured to your specification, and can be linked to samples from the same donor.',
  className = 'py-20 bg-white',
}: AiDataSectionProps) {
  return (
    <section className={className}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-primary-600 uppercase mb-3">
            <FiDatabase aria-hidden="true" />
            AI Data Services
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">{description}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiDataModalities.map((modality, index) => (
            <motion.div
              key={modality.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{modality.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{modality.summary}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={AI_DATA_PATH}
            className="group inline-flex items-center px-8 py-3 rounded-lg border border-primary-600 text-primary-600 font-semibold hover:bg-primary-50 transition-colors duration-300"
          >
            Explore AI Data Services
            <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
