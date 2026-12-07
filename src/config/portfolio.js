/**
 * Portfolio data - Mohit Rahangdale (resume se real information).
 * Kuch bhi badalna ho to sirf yahi file edit karo.
 */

// Apni photo yaha rakho: public/mohit-rahangdale.webp  (ya .jpg/.png - bas niche ka path badal do)
// Photo na mile to page par automatically "MR" monogram dikhega.
export const PROFILE = {
  name: 'Mohit Rahangdale',
  role: 'Website Developer',
  roles: ['Website Developer', 'React.js Developer', 'Django Full-Stack Developer'],
  location: 'Bhopal, Madhya Pradesh, India',
  email: 'mohitrahangdale67890@gmail.com',
  phone: '+91 9302770758',
  phoneHref: 'tel:+919302770758',
  github: 'https://github.com/Mohitr4910',
  githubHandle: 'Mohitr4910',
  photo: '/mohit-rahangdale.webp',
  summary:
    'Website Developer and B.Tech Computer Science graduate with skills in React.js, Django, and SQL databases. Currently working at SAM Global University, Bhopal. Experienced in building responsive web applications with authentication and payment gateway integration through projects.',
};

export const ABOUT_PARAGRAPHS = [
  'I am a Website Developer and B.Tech Computer Science graduate from Bhopal. I currently work at SAM Global University, where I build and maintain web pages, keep content up to date and make sure every layout works smoothly on desktop and mobile.',
  'Beyond my day job, I build full-stack applications with React.js and Django - from a flight booking platform with JWT authentication and Razorpay payments to an e-commerce store with email OTP verification and admin management. I enjoy turning a plain requirement into a clean, responsive and reliable product.',
];

export const HIGHLIGHTS = [
  'Responsive, mobile-friendly user interfaces',
  'JWT authentication & role-based access control',
  'Razorpay payment gateway integration',
  'REST APIs with Django REST Framework & MySQL',
];

export const STATS = [
  { value: '4', label: 'Projects Built' },
  { value: '2', label: 'Live Demos' },
  { value: '4', label: 'Certifications' },
  { value: '2026', label: 'B.Tech Graduate' },
];

export const FACTS = [
  { icon: 'MapPin', label: 'Location', value: 'Bhopal, M.P.' },
  { icon: 'Briefcase', label: 'Currently', value: 'SAM Global University' },
  { icon: 'GraduationCap', label: 'Education', value: 'B.Tech CSE (2022 – 2026)' },
  { icon: 'Mail', label: 'Email', value: 'mohitrahangdale67890@gmail.com', href: 'mailto:mohitrahangdale67890@gmail.com' },
];

export const SKILLS = [
  { group: 'Languages', icon: 'Code2', items: ['HTML', 'CSS', 'JavaScript', 'Python', 'SQL', 'C++ (Basic)'] },
  { group: 'Frameworks', icon: 'Layers', items: ['React.js', 'Django', 'Django REST Framework'] },
  { group: 'Databases', icon: 'Database', items: ['MySQL', 'SQLite'] },
  { group: 'Tools & Platforms', icon: 'Wrench', items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Razorpay', 'Cloudinary'] },
];

export const EXPERIENCE = [
  {
    role: 'Website Developer',
    company: 'SAM Global University Bhopal',
    place: 'Bhopal, M.P.',
    period: 'July 2026 – Present',
    points: [
      'Develop and maintain web pages for the university.',
      'Build responsive layouts that work smoothly on desktop and mobile devices.',
      'Update website content, fix bugs, and improve the user experience.',
    ],
  },
];

// Portfolio data. `concept: true` = personal / practice project (kisi client ke liye nahi bana) - site par "Concept project" label dikhta hai.
// Agar koi project asli client ke liye bana hai to uska `concept` false kar do.
// Screenshot: public/portfolio/<slug>.webp (1280x800 recommended). File na mile to placeholder dikhta hai.
export const PROJECTS = [
  {
    slug: 'mathura-mithai',
    title: 'Mathura Mithai Website',
    type: 'Business Website',
    concept: true,
    summary: 'A responsive website for a sweets shop, with a modern product showcase and an email-based enquiry form.',
    stack: ['React.js', 'Vercel'],
    demo: 'https://mathura-mithai.vercel.app/',
    image: '/portfolio/mathura-mithai.webp',
    points: [
      'Responsive sweets business website with a modern UI and product showcase.',
      'Email-based enquiry feature; deployed on Vercel.',
    ],
  },
  {
    slug: 'flight-booking',
    title: 'Flight Booking Web Application',
    type: 'Full-Stack Platform',
    concept: true,
    summary: 'A full-stack flight booking platform for searching flights, booking for passengers and managing airlines, with secure login and online payments.',
    stack: ['React.js', 'Django REST Framework', 'MySQL', 'JWT', 'Razorpay'],
    demo: 'https://make-my-trip-front-end-zwaz.vercel.app',
    image: '/portfolio/flight-booking.webp',
    points: [
      'Full-stack platform for flight search, passenger booking and airline management.',
      'JWT authentication, role-based access (Admin, Airline, User) and Razorpay payments.',
    ],
  },
  {
    slug: 'clinichub',
    title: 'ClinicHub – Doctor Appointment System',
    type: 'Web Application',
    concept: true,
    summary: 'A responsive appointment booking app where patients can sign up, log in and book appointments, with validated forms.',
    stack: ['React.js', 'Django', 'MySQL'],
    demo: null,
    image: '/portfolio/clinichub.webp',
    points: ['Responsive appointment booking app with user sign-up, login and form validation.'],
  },
  {
    slug: 'ecommerce-store',
    title: 'E-Commerce Web Application',
    type: 'Online Store',
    concept: true,
    summary: 'An online store with product filtering, email OTP verification, an admin panel for managing the catalogue and online payments.',
    stack: ['Django', 'SQLite', 'Razorpay', 'Cloudinary'],
    demo: null,
    image: '/portfolio/ecommerce-store.webp',
    points: ['Online store with product filtering, email OTP verification, admin management and online payments.'],
  },
];

export const EDUCATION = [
  {
    title: 'B.Tech in Computer Science and Engineering',
    school: 'Radharaman Engineering College, Bhopal, M.P.',
    period: '2022 – 2026',
    score: 'CGPA: 7.14',
  },
  {
    title: 'Higher Secondary (10+2), M.P. Board',
    school: 'Govt. Excellence Higher Secondary School, Waraseoni, Balaghat, M.P.',
    period: '',
    score: 'Percentage: 68.2%',
  },
];

export const CERTIFICATIONS = [
  { title: 'Web Page Designing and Development', issuer: 'BECIL (Government of India)', date: 'Feb – Apr 2025' },
  { title: 'JavaScript (1-Month Training, B Grade)', issuer: 'Cybrom Technology Pvt. Ltd.', date: 'Nov 2025' },
  { title: 'Python Full Stack Development (6-Month Training)', issuer: 'Cybrom Technology Pvt. Ltd.', date: 'Feb 2026' },
  { title: 'React (1-Month Training, A Grade)', issuer: 'Cybrom Technology Pvt. Ltd.', date: 'Mar 2026' },
];
