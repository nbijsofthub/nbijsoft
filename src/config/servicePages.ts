export interface ServicePageContent {
  slug: string;
  title: string;
  description: string;
  serviceType: string;
  heading: string;
  intro: string;
  features: string[];
  sections: { heading: string; body: string }[];
}

export const servicePages: ServicePageContent[] = [
  {
    slug: 'opd-software',
    title: 'OPD Software for Clinics in Pune & Nanded | nBijSoft',
    description: 'Manage clinic appointments, patient registration, queues, e-prescriptions and billing with nBijCare OPD software. Based in Pune; serving Nanded and Maharashtra.',
    serviceType: 'Outpatient department management software',
    heading: 'OPD management software for clinics and hospitals',
    intro: 'nBijCare helps outpatient departments organize appointments, patient registration, consultation queues, e-prescriptions and billing in one workflow. nBijSoft is based in Pune, Maharashtra, and can discuss deployments for clinics in Nanded and other locations.',
    features: [
      'Appointment scheduling and patient registration',
      'Consultation queue management',
      'E-prescriptions and billing',
      'Doctor dashboards and operational analytics',
      'Multi-location support',
    ],
    sections: [
      {
        heading: 'Keep outpatient visits organized',
        body: 'Coordinate patient registration, appointments and waiting queues so clinic teams can see the day’s work clearly. The workflow can be reviewed with your staff before rollout.',
      },
      {
        heading: 'Support the consultation workflow',
        body: 'Connect the patient visit with doctor-facing records, e-prescriptions and billing. The goal is to reduce repeated manual entry while keeping the process practical for everyday clinic operations.',
      },
      {
        heading: 'Plan a rollout around your clinic',
        body: 'Discuss your current process, number of locations and staff roles with nBijSoft. We can review requirements with clinics in Pune, Nanded and elsewhere, and agree on product fit and onboarding before implementation.',
      },
    ],
  },
  {
    slug: 'ipd-software',
    title: 'IPD Hospital Software in Pune & Nanded | nBijSoft',
    description: 'Plan inpatient workflows for beds, nursing, clinical records and discharge with custom IPD software. Pune-based nBijSoft serves Pune, Nanded and hospitals across India.',
    serviceType: 'Inpatient department management software',
    heading: 'Custom IPD management software for hospitals',
    intro: 'nBijSoft designs inpatient software around a hospital’s admission, ward and discharge workflows. The scope is planned with each facility and can include bed allocation, nursing tasks, clinical documentation and billing coordination.',
    features: [
      'Admission and bed allocation workflows',
      'Nursing care plans and ward coordination',
      'Clinical documentation',
      'Discharge planning and summaries',
      'Inventory, pharmacy and billing integration planning',
    ],
    sections: [
      {
        heading: 'Coordinate beds, wards and admissions',
        body: 'Map how patients move from admission to a ward and between beds. Clear status and assignment workflows help staff coordinate room availability and inpatient care.',
      },
      {
        heading: 'Fit clinical workflows to your facility',
        body: 'Nursing plans, documentation and discharge processes differ between hospitals. We work with stakeholders to define roles, information needs and approvals before building or integrating software.',
      },
      {
        heading: 'Discuss implementation from Pune',
        body: 'nBijSoft is based in Pune and can work remotely with hospitals in Pune, Nanded and elsewhere across Maharashtra, India and internationally. Deployment, integration and support are scoped to the hospital’s requirements.',
      },
    ],
  },
  {
    slug: 'custom-business-software',
    title: 'Custom Business Software Development in Pune | nBijSoft',
    description: 'Get software built around your billing, inventory, customer, staff and reporting workflows. Pune-based nBijSoft serves businesses across India and remotely worldwide.',
    serviceType: 'Custom business software development',
    heading: 'Custom software built around your business',
    intro: 'If spreadsheets and manual processes are slowing your team down, nBijSoft can design software around the way your business actually works. We build tailored applications for billing, inventory, bookings, customer records, staff workflows and reporting.',
    features: [
      'Workflow discovery and requirements planning',
      'Billing, inventory and booking tools',
      'Customer, patient and staff records',
      'Role-based access and operational reports',
      'Responsive web applications and cloud deployment',
    ],
    sections: [
      {
        heading: 'Start with the process, not a template',
        body: 'We first understand the steps your team follows, the information it needs and the tasks that cause delays. That helps shape a useful scope rather than adding unnecessary features.',
      },
      {
        heading: 'Build software for your team',
        body: 'The solution can bring together records, approvals, schedules, billing and reports in a browser-based workflow. Requirements, integrations and delivery milestones are agreed before development.',
      },
      {
        heading: 'Work with a Pune-based development team',
        body: 'nBijSoft works with businesses in Pune and Nanded, across Maharashtra and India, and can deliver projects remotely for clients outside India.',
      },
    ],
  },
  {
    slug: 'web-development',
    title: 'Website & Web App Development in Pune | nBijSoft',
    description: 'Fast, responsive business websites and web applications built around your goals. Pune-based nBijSoft serves projects across Maharashtra, India and worldwide.',
    serviceType: 'Website and web application development',
    heading: 'Website and web application development',
    intro: 'nBijSoft designs and develops responsive websites and web applications for businesses that need a clear online presence or a custom digital workflow. Projects are planned for usability, accessibility, performance and maintainability.',
    features: [
      'Responsive website design and implementation',
      'Custom web application development',
      'Accessible, mobile-first interfaces',
      'Search-friendly page structure and metadata',
      'Static or cloud deployment planning',
    ],
    sections: [
      {
        heading: 'Websites shaped around business goals',
        body: 'Plan the pages, calls to action and content your visitors need. We build responsive experiences that explain your services clearly across phones, tablets and desktop screens.',
      },
      {
        heading: 'Custom web apps for everyday work',
        body: 'When a standard website is not enough, we can build a web application around your business process, data needs and user roles, with delivery scope agreed before development.',
      },
      {
        heading: 'Pune-based, available for remote projects',
        body: 'We work with businesses in Pune, Nanded and across Maharashtra and India, and can collaborate remotely with clients internationally.',
      },
    ],
  },
];
