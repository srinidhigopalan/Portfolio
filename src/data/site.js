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
export const formEndpoint = '';

// Coffee bean guestbook: paste your Supabase project URL and public "anon" key.
// While empty, beans are only kept in the visitor's own browser.
export const guestbook = {
  supabaseUrl: '',
  supabaseAnonKey: '',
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
  lane: { live: '', code: '', extra: 'https://drive.google.com/drive/folders/1T012VhasGeigwg9Z9V-YsqMtRKOimEsp' },
  carmex: { live: 'https://carmex-ibm-z-datathon.vercel.app/#home', code: '', extra: 'https://drive.google.com/file/d/1_qCBpUQYky2p9PYPqQP9vjcgg4B0_DJX/view', award: 'https://drive.google.com/drive/folders/1HseMfilxYJ3XOW-8D5nYUjip-UN8eupM' },
  taskforge: { live: 'https://mern-final-project-frontend.vercel.app/', code: 'https://github.com/srinidhigopalan/TaskForge' },
  zerotrust: { live: '', code: '' },
  ecotrendz: { live: 'https://youtu.be/O9K1IcT2ta0', code: '' },
};

// Experience links (certificates, letters).
export const experienceLinks = {
  nus: 'https://drive.google.com/drive/folders/1T012VhasGeigwg9Z9V-YsqMtRKOimEsp',
  techMahindra: '',
};

// Certification links, in the order they appear on the Education page.
export const certifications = [
  { name: 'AWS Certified Cloud Practitioner', url: 'https://drive.google.com/drive/folders/1q3NdSkoFEKksFzbzIWD8-D7YjeWsBjkl' },
  { name: 'Practical Data Science on the Cloud · AWS and DeepLearning.AI', url: 'https://drive.google.com/drive/folders/1vHr37qH8CYnVcWQTzveN1Lm3A2Pdx1Hs' },
  { name: 'Introduction to Generative AI · Google Cloud', url: 'https://drive.google.com/drive/folders/1xzCPdONcz1XKSutXXh2WjRpduptkBfEf' },
  { name: 'MERN Full Stack', url: '' },
  { name: 'Financial Markets · Yale', url: 'https://drive.google.com/drive/folders/1p2EISX5evq_zY1UipeCGyZvHwpDtAZTN' },
  { name: 'Behavioral Finance · Duke', url: 'https://drive.google.com/drive/folders/1-jeHZsEM1LjUAJUUDt6KRtFr8ZmqRIx4' },
  { name: 'Financial Analysis and Investment Banking · Finlatics', url: 'https://drive.google.com/drive/folders/18hWGeHhBI6cvjeAehr4iwYYQn5ysN1zP' },
];
