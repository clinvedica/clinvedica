export const AI_DATA_PATH = '/solutions/ai-data';

export type AiDataModality = {
  title: string;
  summary: string;
  fields: string[];
};

export const aiDataModalities: AiDataModality[] = [
  {
    title: 'Digital Pathology',
    summary: 'Tissue images and pathology findings for computational pathology models.',
    fields: [
      'H&E and IHC slide images',
      'Whole-slide imaging',
      'Pathology reports',
      'Histology, grade, and stage',
      'Linked FFPE and frozen tissue',
    ],
  },
  {
    title: 'Medical Imaging',
    summary: 'Radiology studies paired with confirmed diagnoses and clinical context.',
    fields: [
      'CT and MRI',
      'X-ray and ultrasound',
      'Radiology reports',
      'Acquisition details',
      'Imaging linked to diagnosis',
    ],
  },
  {
    title: 'Clinical Records',
    summary: 'Structured patient information that gives each case its clinical context.',
    fields: [
      'Demographics',
      'Diagnosis and medical history',
      'Disease stage and severity',
      'Laboratory results',
      'Comorbidities and medications',
    ],
  },
  {
    title: 'Molecular & Biomarker Data',
    summary: 'Molecular findings that can be connected to the same donor’s biospecimens.',
    fields: [
      'Biomarker results',
      'IHC and molecular markers',
      'Genomic and mutation findings',
      'Expression and multi-omics data',
      'Matched DNA and RNA samples',
    ],
  },
  {
    title: 'Treatment & Outcomes',
    summary: 'Longitudinal records for response prediction and outcome modeling.',
    fields: [
      'Treatment type and sequence',
      'Clinical response',
      'Progression and recurrence',
      'Follow-up duration',
      'Survival and outcome events',
    ],
  },
  {
    title: 'Annotation & Expert Review',
    summary: 'Clinically reviewed labels for model training, validation, and evaluation.',
    fields: [
      'Pathology and radiology review',
      'Clinical annotation',
      'Scoring and adjudication',
      'Ground-truth labels',
      'AI model evaluation',
    ],
  },
];

export const aiDataUseCases = [
  {
    title: 'Computational Pathology',
    description: 'Train and validate models that detect, grade, or characterize disease in tissue images.',
  },
  {
    title: 'Diagnostic AI',
    description: 'Develop algorithms that combine imaging, laboratory, and clinical signals.',
  },
  {
    title: 'Outcome Prediction',
    description: 'Model treatment response, progression, and survival using linked patient histories.',
  },
  {
    title: 'Multimodal Models',
    description: 'Bring pathology, imaging, molecular, and clinical data together for one patient.',
  },
];

export const aiDataProcess = [
  {
    title: 'Define Your Dataset',
    description:
      'Share the disease area, cohort size, data types, required fields, and how the data will be used.',
  },
  {
    title: 'Assess Feasibility',
    description:
      'We review partner hospitals, laboratories, and archives for eligible cases, completeness, and timelines.',
  },
  {
    title: 'Confirm Governance',
    description:
      'Consent, ethics approvals, privacy requirements, and permitted AI use are reviewed before collection begins.',
  },
  {
    title: 'Prepare & Annotate',
    description:
      'Records are extracted, de-identified, structured, linked, and annotated to the agreed specification.',
  },
  {
    title: 'Validate & Deliver',
    description:
      'The dataset is quality checked and transferred securely with its documentation and field definitions.',
  },
];

export const aiDataSchema = [
  { category: 'Identifiers', fields: 'donor_id, specimen_id, case_id' },
  { category: 'Demographics', fields: 'age_group, sex, region' },
  { category: 'Clinical', fields: 'diagnosis, stage, lab_results' },
  { category: 'Pathology', fields: 'slide_image, histology, grade' },
  { category: 'Imaging', fields: 'modality, study_id, findings' },
  { category: 'Molecular', fields: 'biomarkers, mutations, expression' },
  { category: 'Treatment', fields: 'therapy_type, line_of_therapy, response' },
  { category: 'Outcomes', fields: 'progression, recurrence, follow_up_months' },
];

export const aiDataGovernance = [
  {
    title: 'Consent & Ethics',
    description: 'Source permissions, consent, and IRB/IEC requirements are checked for each project.',
  },
  {
    title: 'De-identification',
    description: 'Coded identifiers and privacy safeguards are applied before data is shared.',
  },
  {
    title: 'AI Usage Rights',
    description: 'Permitted research and commercial AI uses are agreed and documented for each dataset.',
  },
  {
    title: 'Secure Delivery',
    description: 'Datasets are transferred through controlled channels with traceable documentation.',
  },
];

export const aiDataFaqs = [
  {
    question: 'Can we request data on its own or together with biospecimens?',
    answer:
      'Both. We can scope a standalone clinical dataset or pair the data with tissue, blood, or biofluid samples from the same donor.',
  },
  {
    question: 'Can different data types be linked to the same patient?',
    answer:
      'Yes, where the source records support it. We assess linkage and completeness during feasibility and report any gaps before the project starts.',
  },
  {
    question: 'Do you offer retrospective and prospective datasets?',
    answer:
      'Yes. Retrospective projects draw on existing records and archives. Prospective projects collect new data under an agreed protocol. Long-term outcomes usually depend on existing follow-up records or a planned follow-up period.',
  },
  {
    question: 'Can the data be used to train commercial AI models?',
    answer:
      'Commercial AI use is reviewed for each project. We confirm that consent, source agreements, and applicable requirements cover the intended use before delivery.',
  },
  {
    question: 'How do we start an AI data project?',
    answer:
      'Submit a feasibility request with your indication, data types, cohort size, required fields, and intended use. Our team will return a feasibility assessment.',
  },
];
