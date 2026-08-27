/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-require-imports */
import React from "react";
import Link from "next/link";
import { FiArrowUpRight, FiMessageSquare } from "react-icons/fi";
import ReviewsCard from "./ReviewsCard";
import Image from "next/image";
import img1 from '@/public/assets/U1.jpg'
import img2 from '@/public/assets/U2.jpg'
import img3 from '@/public/assets/U3.webp'
import img4 from '@/public/assets/U4.jpeg'
import img5 from '@/public/assets/U5.jpeg'
import img6 from '@/public/assets/U6.jpg'


type Props = {
  reviews: {
    name: string;
    avatar: string;
    profession: string;
    comment: string;
  }[];
};

// Column 1: 10 Indian Student Reviews
const col1Reviews = [
  {
    name: "Aarav Mehta",
    handle: "@aarav",
    location: "IN Mumbai",
    avatar: img1,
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
    avatar: img2,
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
    avatar: img3,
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
    avatar: img4,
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
    avatar: img5,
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
    avatar: img6,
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
    avatar: img1,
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
    avatar: img2,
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
    avatar: img3,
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
    avatar: img4,
    profession: "DevOps Specialist",
    company: "Wipro",
    comment:
      "Docker and Kubernetes tutorials are super practical. I was able to set up my first CI/CD pipeline within a week!",
    rating: 5,
  },
];

// Column 2: 10 Indian Student Reviews
const col2Reviews = [
  {
    name: "Tanvi Kapoor",
    handle: "@tanvi",
    location: "IN Chandigarh",
    avatar: img5,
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
    avatar: img6,
    profession: "Cloud Architect",
    company: "TCS",
    comment:
      "AWS and Cloud Practitioner modules are stellar. The mock quizzes prepared me thoroughly for official certification.",
    rating: 5,
  },
  {
    name: "Meera Reddy",
    handle: "@meera",
    location: "IN Hyderabad",
    avatar: img1,
    profession: "Student",
    company: "BITS Pilani",
    comment:
      "The DSA in Java course is top tier. Solved over 200+ LeetCode problems after completing the exercises!",
    rating: 5,
  },
  {
    name: "Karan Bhatia",
    handle: "@karan",
    location: "IN Delhi",
    avatar: img2,
    profession: "Mobile Developer",
    company: "Cred",
    comment:
      "Flutter & React Native courses are super hands-on. Built 3 real app projects during the course duration.",
    rating: 5,
  },
  {
    name: "Divya Agarwal",
    handle: "@divya",
    location: "IN Jaipur",
    avatar: img3,
    profession: "Cybersecurity Analyst",
    company: "HCL",
    comment:
      "Comprehensive ethical hacking and network security modules. The lab exercises are extremely interactive and fun.",
    rating: 5,
  },
  {
    name: "Ishaan Saxena",
    handle: "@ishaan",
    location: "IN Bhopal",
    avatar: img4,
    profession: "Full Stack Dev",
    company: "Thoughtworks",
    comment:
      "TypeScript and Node.js advanced concepts explained effortlessly. LearnNexus is my go-to platform for upskilling.",
    rating: 5,
  },
  {
    name: "Ritu Choudhary",
    handle: "@ritu",
    location: "IN Patna",
    avatar: img5,
    profession: "QA Engineer",
    company: "Cognizant",
    comment:
      "Automation testing with Selenium & Cypress course was super easy to follow. Boosted my career growth significantly.",
    rating: 5,
  },
  {
    name: "Yashraj Singh",
    handle: "@yashraj",
    location: "IN Indore",
    avatar: img6,
    profession: "ML Engineer",
    company: "Fractal Analytics",
    comment:
      "Deep Learning with PyTorch module was explained with mathematical rigor yet simple intuitions. Amazing platform!",
    rating: 5,
  },
  {
    name: "Pooja Bannerjee",
    handle: "@pooja",
    location: "IN Kolkata",
    avatar: img1,
    profession: "Student",
    company: "Jadavpur Univ",
    comment:
      "LMS user interface is buttery smooth. Tracking progress and earning verified certificates gives high motivation.",
    rating: 5,
  },
  {
    name: "Arjun Pillai",
    handle: "@arjun",
    location: "IN Trivandrum",
    avatar: img2,
    profession: "System Engineer",
    company: "UST Global",
    comment:
      "Linux administration and shell scripting course made command line so easy for me. Loved every single module!",
    rating: 5,
  },
];

// Column 3: 10 Indian Student Reviews
const col3Reviews = [
  {
    name: "Simran Kaur",
    handle: "@simran",
    location: "IN Amritsar",
    avatar: img3,
    profession: "UI/UX Designer",
    company: "Nykaa",
    comment:
      "Figma prototyping & design systems course completely transformed my workflow. My design portfolio looks professional now.",
    rating: 5,
  },
  {
    name: "Nikhil Srivastava",
    handle: "@nikhil",
    location: "IN Varanasi",
    avatar: img4,
    profession: "Backend Developer",
    company: "Razorpay",
    comment:
      "System design & database indexing concepts were taught with real-world architecture diagrams. Invaluable knowledge!",
    rating: 5,
  },
  {
    name: "Bhavya Mittal",
    handle: "@bhavya",
    location: "IN Agra",
    avatar: img5,
    profession: "Data Analyst",
    company: "Accenture",
    comment:
      "Power BI and Tableau visualization modules are fantastic. Landed my first data analyst job thanks to LearnNexus!",
    rating: 5,
  },
  {
    name: "Rishi Menon",
    handle: "@rishi",
    location: "IN Kozhikode",
    avatar: img6,
    profession: "Student",
    company: "NIT Calicut",
    comment:
      "Best investment I made during my engineering degree. Self-paced learning allowed me to study along with my college exams.",
    rating: 5,
  },
  {
    name: "Aditi Trivedi",
    handle: "@aditi",
    location: "IN Kanpur",
    avatar: img1,
    profession: "Full Stack Dev",
    company: "Capgemini",
    comment:
      "MERN stack bootcamp is super detailed. From authentication to deployment, everything is covered step-by-step.",
    rating: 5,
  },
  {
    name: "Varun Mukhopadhyay",
    handle: "@varun",
    location: "IN Howrah",
    avatar: img2,
    profession: "DevOps Engineer",
    company: "IBM India",
    comment:
      "Kubernetes cluster setup and Terraform automation lectures are top quality. Every developer should check this out.",
    rating: 5,
  },
  {
    name: "Sneha Kulkarni",
    handle: "@sneha",
    location: "IN Nagpur",
    avatar: img3,
    profession: "Student",
    company: "VNIT Nagpur",
    comment:
      "Community support and instructor QA response time is blazing fast. Never felt stuck on any programming bug!",
    rating: 5,
  },
  {
    name: "Manish Pandey",
    handle: "@manish",
    location: "IN Prayagraj",
    avatar: img4,
    profession: "Python Developer",
    company: "Oracle India",
    comment:
      "Python for beginners to advanced OOP principles explained with crystal clarity. Best course structure on the web!",
    rating: 5,
  },
  {
    name: "Harshini Sundaram",
    handle: "@harshini",
    location: "IN Coimbatore",
    avatar: img5,
    profession: "Frontend Engineer",
    company: "Zoho",
    comment:
      "CSS Tailwind and modern responsive web design modules helped me level up my UI engineering skills tremendously.",
    rating: 5,
  },
  {
    name: "Tarun Rajput",
    handle: "@tarun",
    location: "IN Dehradun",
    avatar: img6,
    profession: "Cloud Engineer",
    company: "LTIMindtree",
    comment:
      "Cloud computing fundamentals to serverless architecture covered with rich hands-on exercises. 10/10 rating!",
    rating: 5,
  },
];


const Reviews = () => {
  return (
    <section className="w-full max-w-7xl mx-auto px-3 max-[360px]:px-2.5 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-8 sm:pb-14 lg:pb-16">
      {/* Header Container: Stacked on mobile (<768px), Side-by-Side on Tablet/Desktop (768px+) */}
      <div className="flex flex-col min-[768px]:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-12 mb-2 sm:mb-4">

        {/* Left Side (768px+): Title & Subtitle Header */}
        <div className="w-full min-[768px]:w-1/2 text-center min-[768px]:text-left font-sans">
          <h2 className="text-base sm:text-lg min-[768px]:text-2xl lg:text-4xl font-extrabold text-black tracking-tight leading-tight">
            Our Students Are <span className="text-brand-sage">Our Strength </span>
            <span className="block min-[640px]:inline min-[768px]:block lg:inline mt-0 min-[640px]:ml-1">
              See What They Say About Us
            </span>
          </h2>
          <p className="mt-2 sm:mt-3 text-slate-custom text-xs sm:text-sm md:text-base font-medium leading-relaxed">
            We take pride in the impact we make. Our students&apos; success speaks for itself,
            with real testimonials showcasing how our platform has transformed their learning journey.
          </p>

          {/* Action Buttons Row - Both buttons in 1 single line across all screen ratios */}
          <div className="mt-3 sm:mt-5 flex items-center justify-center min-[768px]:justify-start gap-2 sm:gap-3 w-full">
            <Link
              href="/courses"
              className="flex-1 sm:flex-none bg-black hover:bg-brand-sage text-white font-bold px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-sm transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 shadow-sm cursor-pointer whitespace-nowrap text-center"
            >
              Explore All Courses
              <FiArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
            </Link>
            <Link
              href="/about"
              className="flex-1 sm:flex-none bg-white hover:bg-black hover:text-white text-black font-bold px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm border border-gray-300 transition-all duration-300 flex items-center justify-center gap-1 sm:gap-2 cursor-pointer shadow-sm whitespace-nowrap text-center"
            >
              Learn About Us
              <FiMessageSquare className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Right Side (768px+): Image Banner */}
        <div className="w-full min-[768px]:w-1/2 flex justify-center min-[768px]:justify-end">
          <Image
            src={require("../../../public/assets/Business.png")}
            width={600}
            height={600}
            alt="Reviews"
            className="rounded-2xl w-full max-w-[260px] sm:max-w-[420px] min-[768px]:max-w-[480px] lg:max-w-[540px] object-cover"
          />
        </div>
      </div>

      {/* Vertical Marquee Grid Container (Straight Alignment) */}
      <div className="relative w-full max-w-7xl mx-auto h-[380px] sm:h-[430px] lg:h-[470px] overflow-hidden py-0">

        {/* Subtle fading top and bottom gradient masks */}
        <div className="absolute top-0 left-0 right-0 h-6 sm:h-8 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-10 sm:h-14 bg-gradient-to-t from-white via-white/80 to-transparent z-10 pointer-events-none" />

        {/* Straight Vertical Marquee Grid */}
        <div className="w-full h-full mx-auto px-2 sm:px-4">
          <div className="grid grid-cols-1 min-[768px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-start h-full">

            {/* Column 1: Upward Infinite Marquee (10 Unique Reviews) */}
            <div className="overflow-hidden h-full">
              <div className="animate-vertical-marquee-up gap-4 sm:gap-6 py-2">
                {[...col1Reviews, ...col1Reviews].map((item, idx) => (
                  <ReviewsCard item={item} key={`col1-${idx}`} />
                ))}
              </div>
            </div>

            {/* Column 2: Downward Infinite Marquee (10 Unique Reviews) */}
            <div className="overflow-hidden h-full hidden min-[768px]:block">
              <div className="animate-vertical-marquee-down gap-4 sm:gap-6 py-2">
                {[...col2Reviews, ...col2Reviews].map((item, idx) => (
                  <ReviewsCard item={item} key={`col2-${idx}`} />
                ))}
              </div>
            </div>

            {/* Column 3: Upward Infinite Marquee (10 Unique Reviews) */}
            <div className="overflow-hidden h-full hidden lg:block">
              <div className="animate-vertical-marquee-up gap-4 sm:gap-6 py-2">
                {[...col3Reviews, ...col3Reviews].map((item, idx) => (
                  <ReviewsCard item={item} key={`col3-${idx}`} />
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
