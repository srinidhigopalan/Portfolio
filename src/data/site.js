// Everything you might want to change lives here.
// Leave a link as '' and its button simply won't appear on the site.

export const contact = {
  email: 'srinidhigopalan7@gmail.com',
  linkedin: 'https://www.linkedin.com/in/srinidhi-gopalan',
  github: 'https://github.com/srinidhigopalan',
  cv: '',               // e.g. '/Srinidhi_Gopalan_CV.pdf' (put the file in /public)
};

// Contact form: create a free form at https://formspree.io and paste its URL here.
// While empty, the form opens the visitor's email app instead (if an email is set above).
export const formEndpoint = 'https://formspree.io/f/xdezaqez';

// Coffee bean guestbook (Supabase). Set up the table once with supabase/guestbook.sql,
// then paste the Project URL and the public key (publishable or anon) here.
// These two values are safe to be public: the database only lets visitors read and add beans.
// While empty, beans are only kept in the visitor's own browser.
export const guestbook = {
  supabaseUrl: 'https://gyvrbctkkgmikmwdpfid.supabase.co',
  supabaseAnonKey: 'sb_publishable_dFGTppeQQKvxrLqGYRrI9w__xi1mYEU',
};

export const nav = [
  { href: '/', label: 'Home', num: '01', key: 'home' },
  { href: '/projects', label: 'Projects', num: '02', key: 'projects' },
  { href: '/research', label: 'Research', num: '03', key: 'research' },
  { href: '/experience', label: 'Experience', num: '04', key: 'experience' },
  { href: '/education', label: 'Education', num: '05', key: 'education' },
  { href: '/interests', label: 'Interests', num: '06', key: 'interests' },
  { href: '/contact', label: 'Contact', num: '07', key: 'contact' },
];

export const ieeeUrl = 'https://ieeexplore.ieee.org/abstract/document/11140892';

// Project links. live = demo / paper / video, code = GitHub repo, extra = any additional link (e.g. a Drive file).
export const projectLinks = {
  aml: { live: 'https://aml-risk-api-a453.onrender.com', code: 'https://github.com/srinidhigopalan/aml-risk-api' },
  ieee: { live: ieeeUrl, code: '' },
  nasa: { live: 'https://www.spaceappschallenge.org/2023/find-a-team/lambda-prime/?tab=details', code: '' },
  lane: { live: '', code: '', extra: '' },
  carmex: { live: 'https://carmex-ibm-z-datathon.vercel.app/#home', code: '', extra: 'https://drive.google.com/file/d/1_qCBpUQYky2p9PYPqQP9vjcgg4B0_DJX/view', award: 'https://drive.google.com/drive/folders/1HseMfilxYJ3XOW-8D5nYUjip-UN8eupM' },
  taskforge: { live: 'https://mern-final-project-frontend.vercel.app/', code: 'https://github.com/srinidhigopalan/TaskForge' },
  zerotrust: { live: '', code: '' },
  ecotrendz: { live: 'https://youtu.be/O9K1IcT2ta0', code: '' },
};

// Experience links (certificates, letters).
export const experienceLinks = {
  nus: '',
  techMahindra: '',
};

// Certification links, in the order they appear on the Education page.
export const certifications = [
  { name: 'AWS Certified Cloud Practitioner', url: '' },
  { name: 'Practical Data Science on the Cloud · AWS and DeepLearning.AI', url: '' },
  { name: 'Introduction to Generative AI · Google Cloud', url: '' },
  { name: 'MERN Full Stack', url: '' },
  { name: 'Financial Markets · Yale', url: '' },
  { name: 'Behavioral Finance · Duke', url: '' },
  { name: 'Financial Analysis and Investment Banking · Finlatics', url: '' },
];
