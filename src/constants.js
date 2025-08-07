// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import neonLogo from './assets/tech_logo/neon.jpg';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import supabaseLogo from './assets/tech_logo/supabaselogo.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';

// Experience Section Logo's
import suvidhaLogo from './assets/company_logo/suvidhaLogo.jpg';

// Education Section Logo's
import mduLogo from './assets/education_logo/mduLogo.png';
import sdLogo from './assets/education_logo/sdLogo.jpg';
import jhankarLogo from './assets/education_logo/jhankarLogo.jpg';

// Project Section Logo's
import creoLogo from './assets/work_logo/creoLogo.png';
import smartStudyLogo from './assets/work_logo/smartStudyLogo.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },

    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      {name: 'Supabase', logo: supabaseLogo},
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
      {name: 'Neon', logo: neonLogo},
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: suvidhaLogo,
      role: "Software Developer (Web)-Intern",
      company: "Suvidha Foundtion",
      date: "December 2024 - January 2025",
      desc: "Developed dynamic and scalable web applications using the MERN stack.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: mduLogo,
      school: "Maharishi Dayanand Univeristy - SAITM Gurugram",
      date: "Sept 2022 - Present",
      grade: "7.2 CGPA",
      desc: "I am pursuing my Bachelor's degree (BTech) in Computer Science and Engineering from Maharishi Dayanand University (St. Andrews Institute Of Technology and Management), Gurugram. I gained a strong foundation in programming, software development, and computer science principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Web Development, Computer Networks, Object Oriented Programming and Software Engineering. I am actively participating in various workshops and technical events, which enhanced my skills and knowledge. My experience at Maharishi Dayanand University is instrumental in shaping my technical abilities and professional growth.",
      degree: "Bachelors of Technology - BTech",
    },
    {
      id: 1,
      img: sdLogo,
      school: "S D Memorial Sr. Sec. School - Gurugram",
      date: "Apr 2021 - March 2022",
      grade: "80%",
      desc: "I completed my class 12 education from S D Memorial Sr. Sec. School, Gurugram, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM).",
      degree: "CBSE(XII) - PCM",
    },
    {
      id: 2,
      img: jhankarLogo,
      school: "Jhankar International School, Gurugram",
      date: "Apr 2019 - March 2020",
      grade: "90%",
      desc: "I completed my class 10 education from Jhankar International School, Gurugram, under the CBSE board, where I optes for Standard Maths , Science and Computer.",
      degree: "CBSE(X), Standard Maths,Science and Computer Application",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "CreoBot",
      description:
        "CreoBot is a full-stack AI-integrated web application that offers powerful tools for automated content creation. From generating blogs and articles to AI-driven image editing and resume reviews, it provides an all-in-one creative solution. Seamlessly blends Gemini and OpenAI APIs to produce both text and images, backed by modern authentication and scalable cloud storage.",
      image: creoLogo,
      tags: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "NeonDB", "Clerk", "Cloudinary", "OpenAI", "Gemini", "Axios", "pdf-parse"],
      github: "https://github.com/manishtiwari2k3/creoBot.git",
      webapp: "https://creo-bot.vercel.app/",
    },
    {
      id: 1,
      title: "SmartStudy",
      description:
        "SmartStudy is a full-stack interactive educational platform designed to enhance personalized learning experiences. It offers intelligent course recommendations, user-driven feedback integration, and a mobile-friendly interface that adapts to all devices.",
      image: smartStudyLogo,
      tags: ["React.js", "Tailwind CSS", "JavaScript", "MySQL", "Appwrite"],
      github: "https://github.com/manishtiwari2k3/smartstudy-SIH-2024-.git",
      webapp: "https://#/",
    },
  ];  