// Edit your details here. Put images in public/images and use paths like "/images/me.jpeg".
export const ME = {
  name: "Adrian Paul Sande", initials: "AS", title: "Student | Developer | Designer",
  intro: "I build web and mobile applications that solve real-world problems.",
  bio: "I'm a computer science student who builds web apps, Android apps, and AI-integrated systems. I care about polished, user-friendly interfaces backed by solid engineering.",
  photo: "/images/me.jpeg", location: "Manila, Philippines", email: "adrianpaulsande@gmail.com",
  interests: ["Machine Learning", "Database Management", "Artificial Intelligence", "Web Development", "Mobile Development", "UI/UX Design"],
  now: ["Thesis on SQL query optimization", "Rice price forecasting research", "Improving SchemaLens"],
};

export const SOCIALS = [
  { label: "GitHub", icon: "github", url: "https://github.com/2adriansande" },
  { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/adrian-sande-79b489254/" },
];

export const PROJECTS = [
  {
    title: "SchemaLens", category: "Web",
    text: "AI-powered SQL learning platform with a practice compiler, ERD visualization, tutorials, and badges.",
    tech: ["Python", "Flask", "SQLAlchemy", "Gemini API"], image: "", demo: "",
    repo: "https://github.com/2adriansande/schema-lens",
  },
  {
    title: "BarberBuddy", category: "Java",
    text: "Android app that recommends hairstyles using face landmark detection and a weighted match score.",
    tech: ["Java", "Android", "MediaPipe", "CameraX"], image: "", demo: "",
    repo: "https://github.com/programingIsGood/BarberBuddy",
  },
  {
    title: "Persian Character Recognition", category: "Python",
    text: "Recognizes isolated Persian letters from images, with a Streamlit interface for uploads.",
    tech: ["Python", "PyTorch", "OpenCV", "Streamlit"], image: "", demo: "",
    repo: "https://github.com/2adriansande/PersianCharacterRecognition",
  },
  {
    title: "Face Recognition", category: "Python",
    text: "A Python project exploring face recognition.",
    tech: ["Python"], image: "", demo: "",
    repo: "https://github.com/2adriansande/Face-Recognition-Project",
  },
  {
    title: "Rice Quality Project", category: "Python",
    text: "A Python project focused on rice quality.",
    tech: ["Python"], image: "", demo: "",
    repo: "https://github.com/2adriansande/rice_quality_project",
  },
  {
    title: "Bank Management System", category: "Python",
    text: "A Python application for bank management.",
    tech: ["Python"], image: "", demo: "",
    repo: "https://github.com/2adriansande/Bank-Management-System",
  },
  {
    title: "ClassPing", category: "Java",
    text: "An application development project built in Java.",
    tech: ["Java"], image: "", demo: "",
    repo: "https://github.com/2adriansande/ClassPing",
  },
  {
    title: "Express.js Practice", category: "Practice",
    text: "Exercises in building servers with Express.js.",
    tech: ["Express.js"], image: "", demo: "",
    repo: "https://github.com/2adriansande/Express.js-Project",
  },
  {
    title: "Express.js Practice 2", category: "Practice",
    text: "Further Express.js exercises.",
    tech: ["Express.js"], image: "", demo: "",
    repo: "https://github.com/2adriansande/express_js-",
  },
  {
    title: "File Serving with Node", category: "Practice",
    text: "File serving practice with Node.js.",
    tech: ["Node.js"], image: "", demo: "",
    repo: "https://github.com/2adriansande/file-node",
  },
];

export const SKILLS = {
  Languages: ["Python", "Java", "C++", "SQL"],
  Frameworks: ["Next.js", "Tailwind CSS", "Flask", "Express.js"],
  "AI / ML": ["PyTorch", "scikit-learn", "OpenCV"],
  Databases: ["PostgreSQL", "MongoDB", "SQLite"],
  Tools: ["Git", "Figma"],
};

export const TIMELINE = {
  Education: [["BS Computer Science", "Technological Institute of the Philippines, 2023-Present"]],
  Experience: [],
  Achievements: [
    ["Claude Code 101", "Claude Academy, December 2026"],
    ["AI Fluency: Framework and Foundations", "Claude Academy, December 2026"],
    ["AWS Databases for Agentic AI Demonstrated", "AWS, December 2026"],
    ["Problem Solving and Innovation - Job Ready", "Skills Development Network, November 2026"],
    ["Employer Information Session: Co-work, Co-exist (Alliance Software Inc.)", "TIP Career Center, S.Y. 2026-2027"],
    ["Smart Conversations Start Here: Chatbots Powered by Next.js", "TIP Manila, October 2025"],
    ["2nd Place, Future Frontiers: AI Ideathon for #AILiteracy", "DashoContent, October 2024"],
    ["1st Place, INNOV8: Pitch Your Future", "2024"],
  ],
};