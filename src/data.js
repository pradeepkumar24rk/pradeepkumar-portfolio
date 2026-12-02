import img1 from "./img/tictac.gif";
import img2 from "./img/notes.PNG";
import thirdi from "./img/Thirdi .png";
import evhub from "./img/EVHub.jpg";
import cts from "./img/cts.jpg";
import nptel from "./img/NPTEL JAVA.jpeg";
import c from "./img/Introduction To Programming In C.jpg";
import icom from "./img/icom.png"
import chat from "./img/Chatting.png"
import cricket from "./img/Intra Cricket Tournament.jpg"

export const project = [
  
  {
    name: "EVHub",
    img: evhub,
    describe: " This iOS app assists users in discovering nearby charging stations, reserving slots, and enables station owners to add hubs to the map. It also ensures secure authentication for both station owners and public users.",
    slink: "https://github.com/pradeepkumar24rk/i-community",
    demo: "https://www.linkedin.com/posts/pradeepkumar-r-520520202_evhubapp-evcharging-innovation-activity-7124746102658011136-9-h5?utm_source=share&utm_medium=member_desktop",
  },
  {
    name: "Nothing's New",
    img: icom,
    describe: "Its dynamic website allows users to post blogs, share knowledge, search for blogs, message others, collaborate on a whiteboard, and follow other users. Users can save and share their favorite content, like and comment on posts, and ensure secure authentication.",
    slink: "https://github.com/pradeepkumar24rk/i-community",
    demo: "https://nothingsnew.netlify.app",
  },
  {
    name: "Chat Application",
    img: chat,
    describe: "The site enables team members to communicate via socket.io. Its interface is built with reactjs and styled components for seamless user experience and interaction.",
    slink: "https://github.com/pradeepkumar24rk/Chatting",
    demo: "https://teamchat24rk.netlify.app/",
  },
  {
    name: "Third i",
    img: thirdi,
    describe: "This landing website help to discover and download the third i application utilizes Deep Learning to implement the concept of Obstacles Detection and Distance Estimation, providing a convenient and reliable guidance system for the visually impaired.",
    slink: "https://github.com/pradeepkumar24rk/Third_i",
    demo: "https://thirdi.netlify.app/",
  },
  {
    name: "TicTacToe",
    img: img1,
    describe: "A tic tac toe game built using React JS, which allows two players to take turns marking X's and O's on a 3x3 grid. The game determines the winner based on the player who is first to get three of their marks in a row, column, or diagonal.",
    slink: "https://github.com/pradeepkumar24rk/TicTac",
    demo: "https://tictactoe24rk.netlify.app/",
  },
  {
    name: "Ocean Notes",
    img: img2,
    describe: "This website allows users to securely store and access their important notes through a personalized login system implemented with PHP. Users can easily log in and out of their account, ensuring the safety and privacy of their notes.",
    slink: "https://github.com/pradeepkumar24rk/Ocean-Notes",
    demo: "",
  },
];

export const achievementImg = [
  {
    img: cts,
  },
  {
    img: nptel,
  },
  {
    img: c,
  },
  {
    img: cricket,
  },
];

export const experience = [
  {
    title: "Tata Consultancy Services (TCS)",
    role: "System Engineer",
    employmentType: "Full-time",
    date: "Jan 2025 - Present",
    projects: [
      {
        title: "Airline booking platform",
        description: "Navitaire integration with Redis caching",
        technologies: ["Node.js", "TypeScript", "Redis", "REST", "SOAP"],
        highlights: [
          "Built Node.js services integrating Navitaire REST and SOAP APIs to exchange booking data with external systems.",
          "Added Redis caching to reduce repeated Navitaire calls, external API costs, and response times.",
          "Designed data-specific cache keys, TTL expiry, and invalidation; cache misses fetch from Navitaire and repopulate the cache.",
          "Added direct API fallback and error logging so requests continue if Redis is unavailable.",
        ],
      },
      {
        title: "Secure large file download service",
        description: "Streamed downloads with authentication and HTTP Range support",
        technologies: ["Node.js Streams", "HTTP Range", "Authentication"],
        highlights: [
          "Built a stream-based download API for files up to approximately 2 GB, using backpressure to keep memory usage low and steady.",
          "Protected downloads with authentication and authorization checks.",
          "Enabled resumable downloads after interruptions with HTTP Range requests.",
          "Designed concurrent downloads to use constant per-request memory, with capacity governed by bandwidth rather than file size.",
        ],
      },
      {
        title: "AI code review agent",
        description: "Multi-step workflow for security and performance reviews",
        technologies: ["Python", "LangChain", "LangGraph", "AWS Bedrock"],
        highlights: [
          "Developed a LangGraph agent to review code for security vulnerabilities and performance bottlenecks and recommend actionable fixes.",
          "Modeled review as a stateful workflow to collect code, analyze it, validate findings, and recommend fixes using LangChain and AWS Bedrock.",
          "Sent relevant code chunks rather than entire repositories to help control token cost and latency.",
          "Improved reliability with structured prompts, source-code validation, retries, and timeouts for LLM failures.",
        ],
      },
      {
        title: "Jasper AI report automation",
        description: "Automated AI-assisted report generation from source data",
        technologies: ["Backend", "AI", "Automation"],
        highlights: [
          "Automated report generation with a backend service, replacing manual preparation with a repeatable workflow.",
          "Generated report content from source data and exposed API-driven components for programmatic triggers.",
        ],
      },
      {
        title: "Cloud, security & frontend",
        description: "Serverless applications, access control, and admin dashboards",
        technologies: [
          "AWS",
          "Microsoft Authentication",
          "React.js",
          "React Table",
          "Chart.js",
          "Redux",
          "Axios",
          "React Hook Form",
        ],
        highlights: [
          "Deployed serverless applications with AWS Lambda, API Gateway, and S3; used CloudWatch for monitoring, logging, and troubleshooting.",
          "Implemented Microsoft Authentication and role-based access control (RBAC) across applications.",
          "Built React admin dashboards with React Table and Chart.js, and reusable components with Redux, Axios interceptors, and React Hook Form.",
        ],
      },
    ],
  },
];

export const internships = [
  {
    title: "Weboney",
    role: "iOS Developer Intern",
    date: "Nov 2024 - Jan 2025",
    highlights: [
      "Developed iOS features in Swift and UIKit using Xcode, with additional exposure to React Native.",
      "Built interactive maps and location-based features with MapKit.",
      "Added lightweight persistence with UserDefaults and managed in-app and system notifications with Notification Center.",
      "Implemented pull-to-refresh and pagination to improve user experience and data handling.",
      "Integrated the Cashfree SDK for secure in-app payments.",
    ],
  },
  {
    title: "Mallow Technologies",
    role: "Junior iOS Developer Intern",
    date: "Aug 2023 - Nov 2023",
    highlights: [
      "Developed iOS apps in Swift and UIKit with Xcode, applying object-oriented and functional programming concepts.",
      "Translated Figma designs into functional user interfaces.",
      "Consumed RESTful APIs with Alamofire, handling requests, data processing, and JSON encoding and decoding.",
      "Applied SOLID principles and the MVVM pattern to build maintainable applications.",
      "Managed libraries with Swift Package Manager and CocoaPods, and collaborated using Git.",
      "Debugged and optimized projects for smooth functionality.",
    ],
  },
  {
    title: "Interdeccaan Solutions",
    role: "Web Development Intern",
    date: "May 2022 - Aug 2022",
    highlights: [
      "Contributed to the development and maintenance of the company website with React.js and interactive features.",
      "Built and maintained a static React.js website with performance and clean architecture in mind.",
      "Used Tailwind CSS for responsive styling and integrated EmailJS for automated email functionality.",
    ],
  },
];
