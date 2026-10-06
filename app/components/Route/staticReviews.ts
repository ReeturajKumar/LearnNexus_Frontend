// Seed testimonials shown on the home page alongside the real platform
// reviews people submit through the "Give Us Rating" modal. They keep the
// marquee full while genuine reviews are still coming in; real ones are
// rendered first (see Reviews.tsx).
//
// The original portrait assets (U1-U6) are no longer in public/assets, so
// every entry falls back to the bundled default avatar -- drop the images
// back in and swap the `avatar` values to restore the faces.
const DEFAULT_AVATAR = "/assets/avatar.webp";

export type StaticReview = {
  name: string;
  handle: string;
  location: string;
  avatar: string;
  profession: string;
  company: string;
  comment: string;
  rating: number;
};

const staticReviews: StaticReview[] = [
  {
    name: "Aarav Mehta",
    handle: "@aarav",
    location: "IN Mumbai",
    avatar: DEFAULT_AVATAR,
    profession: "Student",
    company: "IIT Bombay",
    comment:
      "I had the pleasure of exploring LearnNexus. The courses are structured exceptionally well and helped me master core web dev concepts quickly!",
    rating: 5,
  },
  {
    name: "Neha Sharma",
    handle: "@neha",
    location: "IN Delhi",
    avatar: DEFAULT_AVATAR,
    profession: "CS Student",
    company: "Delhi University",
    comment:
      "Thanks for your amazing learning platform! The teaching style is outstanding, and the hands-on projects are top-notch.",
    rating: 5,
  },
  {
    name: "Rohan Gupta",
    handle: "@rohan",
    location: "IN Bengaluru",
    avatar: DEFAULT_AVATAR,
    profession: "Software Engineer",
    company: "Flipkart",
    comment:
      "LearnNexus helped me transition from frontend to full-stack engineering smoothly. The system design course is elite.",
    rating: 5,
  },
  {
    name: "Priya Iyer",
    handle: "@priya",
    location: "IN Chennai",
    avatar: DEFAULT_AVATAR,
    profession: "Junior Web Dev",
    company: "Infosys",
    comment:
      "Love the interactive course structure and the mentor support feature! Best LMS platform I have used so far.",
    rating: 4,
  },
  {
    name: "Vaibhavi Singh",
    handle: "@vaibhavi",
    location: "IN Noida",
    avatar: DEFAULT_AVATAR,
    profession: "Data Scientist",
    company: "Microsoft India",
    comment:
      "The in-depth and well-structured courses at LearnNexus helped me master AI & machine learning concepts with complete ease.",
    rating: 5,
  },
  {
    name: "Ananya Rao",
    handle: "@ananya",
    location: "IN Hyderabad",
    avatar: DEFAULT_AVATAR,
    profession: "UI/UX Designer",
    company: "Adobe India",
    comment:
      "LearnNexus provided me with an amazing learning experience! The design courses were hands-on, and helped me land my dream job.",
    rating: 5,
  },
  {
    name: "Vikramaditya Deshmukh",
    handle: "@vikram",
    location: "IN Pune",
    avatar: DEFAULT_AVATAR,
    profession: "Backend Dev",
    company: "Zomato",
    comment:
      "The Go & Microservices path is unbeatable. Practical projects and clear code walk-throughs helped me upgrade my skills.",
    rating: 5,
  },
  {
    name: "Shreya Kulkarni",
    handle: "@shreya",
    location: "IN Pune",
    avatar: DEFAULT_AVATAR,
    profession: "AI Engineer",
    company: "Tech Mahindra",
    comment:
      "Super intuitive interface and high-quality video lectures. The AI prompt engineering course is a must-take!",
    rating: 5,
  },
  {
    name: "Kabir Joshi",
    handle: "@kabir",
    location: "IN Gurugram",
    avatar: DEFAULT_AVATAR,
    profession: "Product Analyst",
    company: "Paytm",
    comment:
      "The data analytics path boosted my SQL & Python confidence immensely. Highly recommend LearnNexus to every student.",
    rating: 5,
  },
  {
    name: "Aditya Verma",
    handle: "@aditya",
    location: "IN Lucknow",
    avatar: DEFAULT_AVATAR,
    profession: "DevOps Specialist",
    company: "Wipro",
    comment:
      "Docker and Kubernetes tutorials are super practical. I was able to set up my first CI/CD pipeline within a week!",
    rating: 5,
  },
  {
    name: "Tanvi Kapoor",
    handle: "@tanvi",
    location: "IN Chandigarh",
    avatar: DEFAULT_AVATAR,
    profession: "Frontend Dev",
    company: "Swiggy",
    comment:
      "React and Next.js masterclass on LearnNexus is pure gold! The state management section clarified all my doubts.",
    rating: 5,
  },
  {
    name: "Siddharth Nair",
    handle: "@siddharth",
    location: "IN Kochi",
    avatar: DEFAULT_AVATAR,
    profession: "Cloud Architect",
    company: "TCS",
    comment:
      "AWS and Cloud Practitioner modules are stellar. The mock quizzes prepared me thoroughly for official certification.",
    rating: 5,
  },
];

export default staticReviews;
