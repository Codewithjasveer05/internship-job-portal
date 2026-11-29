require('dotenv').config();
const mongoose = require('mongoose');
const Opportunity = require('./models/Opportunity');

const data = [
  {
    title: 'Frontend Developer Intern',
    company: 'TechNova Solutions',
    type: 'Internship',
    domain: 'Web Development',
    location: 'Mumbai',
    experience: 'Fresher',
    description: 'Work with React.js to build responsive UI components. Basic knowledge of HTML, CSS and JavaScript required.',
    applicationLink: 'https://example.com/apply/frontend',
  },
  {
    title: 'Backend Developer',
    company: 'CloudKart',
    type: 'Job',
    domain: 'Web Development',
    location: 'Bangalore',
    experience: '1-2 Years',
    description: 'Build REST APIs using Node.js, Express and MongoDB. Experience with authentication and deployment is a plus.',
    applicationLink: '',
  },
  {
    title: 'Data Analyst Intern',
    company: 'Insight Analytics',
    type: 'Internship',
    domain: 'Data Science',
    location: 'Remote',
    experience: 'Fresher',
    description: 'Clean and analyze datasets using Python, Pandas and Excel. Create dashboards and reports.',
    applicationLink: '',
  },
  {
    title: 'Machine Learning Engineer',
    company: 'AI Labs India',
    type: 'Job',
    domain: 'Data Science',
    location: 'Pune',
    experience: '2-3 Years',
    description: 'Design and deploy ML models. Strong Python, scikit-learn and TensorFlow skills required.',
    applicationLink: '',
  },
  {
    title: 'UI/UX Design Intern',
    company: 'PixelCraft Studio',
    type: 'Internship',
    domain: 'Design',
    location: 'Delhi',
    experience: 'Fresher',
    description: 'Create wireframes and prototypes in Figma. Collaborate with developers to improve user experience.',
    applicationLink: '',
  },
  {
    title: 'Digital Marketing Executive',
    company: 'GrowthHive',
    type: 'Job',
    domain: 'Marketing',
    location: 'Hyderabad',
    experience: '0-1 Years',
    description: 'Manage social media campaigns, SEO and content marketing for clients.',
    applicationLink: '',
  },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Opportunity.deleteMany();
    await Opportunity.insertMany(data);
    console.log('Sample opportunities added!');
  } catch (err) {
    console.error(err.message);
  } finally {
    await mongoose.disconnect();
  }
})();