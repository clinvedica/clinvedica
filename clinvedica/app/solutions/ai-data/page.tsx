'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowLeft, FiArrowRight, FiCheckCircle, FiLink } from 'react-icons/fi';
import FAQSection from '@/components/FAQSection';
import ProcessStep from '@/components/ProcessStep';
import {
  aiDataFaqs,
  aiDataGovernance,
  aiDataModalities,
  aiDataProcess,
  aiDataSchema,
  aiDataUseCases,
} from '@/lib/ai-data';
import { therapeuticAreas } from '@/lib/therapeutic-areas';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

function SectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <motion.div {...fadeIn} className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
      <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">{description}</p>
    </motion.div>
  );
}

const linkedLayers = ['Biospecimen', 'Pathology', 'Imaging', 'Clinical Records', 'Molecular', 'Treatment', 'Outcomes'];

const collectionModels = [
  {
    title: 'Retrospective Datasets',
    description:
      'We identify suitable cases in existing hospital records and pathology archives, then extract, structure, and de-identify the data.',
    points: ['Archived pathology material', 'Existing clinical records', 'Historical imaging', 'Recorded follow-up and outcomes'],
  },
  {
    title: 'Prospective Collection',
    description:
      'When the dataset you need does not exist, we organize new collection through partner sites under an agreed protocol.',
    points: ['Defined inclusion criteria', 'Structured data capture', 'Planned sample and image collection', 'Ongoing quality review'],
  },
];

export default function AiDataPage() {
  return (
    <div className="bg-white">
      <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/solutions"
            className="inline-flex items-center text-primary-600 hover:text-teal-600 mb-6 transition-colors"
          >
            <FiArrowLeft className="mr-2" />
            Back to Solutions
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-primary-600 to-teal-600 bg-clip-text text-transparent">
                Clinical Data for AI &amp; Machine Learning
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mb-8">
              Custom, de-identified datasets for training and validating healthcare AI, sourced through our
              pan-India network of hospitals and research centers.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {['Built to your specification', 'Same-patient linkage', 'Pairs with biospecimens', 'Ethically sourced'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-white text-sm font-medium text-primary-700 border border-primary-100"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
            <Link
              href="/feasibility-request"
              className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary-600 to-teal-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              Request a Dataset
              <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Data We Provide"
            description="Choose the data types your model needs. We source, prepare, and deliver them as one structured dataset."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiDataModalities.map((modality, index) => (
              <motion.div
                key={modality.title}
                {...fadeIn}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                className="bg-white rounded-xl p-6 shadow-md border border-gray-100"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{modality.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{modality.summary}</p>
                <ul className="space-y-1.5">
                  {modality.fields.map((field) => (
                    <li key={field} className="text-sm text-gray-700 flex items-start">
                      <span className="text-primary-600 mr-2" aria-hidden="true">
                        •
                      </span>
                      {field}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-500">
            Availability of each data type and field is confirmed during feasibility assessment.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="One Patient, Connected Data"
            description="Pathology, imaging, clinical history, and outcomes become more useful when they belong to the same patient. We link them under a single coded identifier."
          />
          <motion.div {...fadeIn} className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-10">
            <div className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-primary-600 to-teal-600 text-white font-semibold text-sm">
                <FiLink aria-hidden="true" />
                Coded Patient ID
              </span>
            </div>
            <ul className="flex flex-wrap justify-center gap-3">
              {linkedLayers.map((layer) => (
                <li
                  key={layer}
                  className="px-4 py-2 rounded-lg bg-primary-50 border border-primary-100 text-sm font-medium text-gray-800"
                >
                  {layer}
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            <motion.div {...fadeIn} className="lg:col-span-2">
              <h3 className="text-2xl font-bold text-gray-900 mb-3">What a Dataset Can Include</h3>
              <p className="text-gray-600 leading-relaxed">
                This example shows a typical oncology dataset structure. Your final fields, formats, and cohort are
                agreed for your project.
              </p>
            </motion.div>
            <motion.div
              {...fadeIn}
              className="lg:col-span-3 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <table className="w-full text-left text-sm">
                <thead className="bg-primary-50 text-gray-900">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Category
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Example Fields
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {aiDataSchema.map((row) => (
                    <tr key={row.category}>
                      <th scope="row" className="px-4 py-3 font-medium text-gray-900 align-top">
                        {row.category}
                      </th>
                      <td className="px-4 py-3 font-mono text-xs sm:text-sm text-gray-600 break-words">{row.fields}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Built for Healthcare AI"
            description="Support for AI developers, diagnostics companies, and life sciences teams at every stage of model development."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiDataUseCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                {...fadeIn}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-gray-50 rounded-xl p-6 shadow-sm border border-gray-100"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{useCase.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{useCase.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeIn} className="mt-12 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Disease Areas We Cover</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {therapeuticAreas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/therapeutic-area/${area.slug}`}
                  className="px-4 py-2 rounded-full border border-primary-200 text-sm font-medium text-primary-700 hover:bg-primary-50 transition-colors"
                >
                  {area.title}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Two Ways to Source Your Data"
            description="Use existing clinical archives or start a new collection designed around your requirements."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {collectionModels.map((model) => (
              <motion.div
                key={model.title}
                {...fadeIn}
                className="bg-white rounded-xl p-6 md:p-8 shadow-md border border-gray-100"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{model.title}</h3>
                <p className="text-gray-600 mb-5 leading-relaxed">{model.description}</p>
                <ul className="space-y-2">
                  {model.points.map((point) => (
                    <li key={point} className="flex items-start text-sm text-gray-700">
                      <FiCheckCircle className="text-primary-600 mr-2 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="How We Deliver AI Data"
            description="A clear, documented path from your requirements to a ready-to-use dataset."
          />
          <div className="max-w-4xl mx-auto space-y-8">
            {aiDataProcess.map((step, index) => (
              <ProcessStep
                key={step.title}
                number={index + 1}
                title={step.title}
                description={step.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Responsible Data Governance</h2>
            <p className="text-gray-200 text-lg max-w-3xl mx-auto">
              Every dataset is reviewed for privacy, consent, and permitted use before it is shared.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiDataGovernance.map((item) => (
              <div key={item.title} className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/quality-compliance"
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-500 transition-colors duration-300"
            >
              Learn more about our quality framework
            </Link>
          </div>
        </div>
      </section>

      <FAQSection faqs={aiDataFaqs} subtitle="Common questions about our clinical datasets for AI." />

      <section className="py-20 bg-gradient-to-r from-primary-600 to-teal-600">
        <motion.div {...fadeIn} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Tell Us What Data Your Model Needs</h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Share your cohort, data types, and intended use, and we will assess feasibility across our network.
          </p>
          <Link
            href="/feasibility-request"
            className="inline-flex items-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
          >
            Request Dataset Feasibility
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
