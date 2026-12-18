const projects = [
  {
    id: 1,
    title: "Sri Bhoomi Organics",
    description: "A full-stack organic products e-commerce application.",
     overview:
      "Sri Bhoomi Organics is an e-commerce web application designed to provide customers with an online platform to explore and purchase organic products. The application includes a customer-facing storefront and an admin dashboard for managing products and store operations.",
    problem:
      "Customers need a convenient way to discover organic products and access product information. Managing products manually can also become difficult as an online store grows.",
    objectives: [
      "Build an easy-to-use online shopping interface.",
      "Provide product browsing and management functionality.",
      "Create an administration dashboard.",
      "Connect the frontend, backend and database."
    ],
    features: [
      {
        title: "Product Management",
        description:
          "Administrators can create, update and delete products."
      },
      {
        title: "Product Browsing",
        description:
          "Customers can explore available organic products."
      },
      {
        title: "User Authentication",
        description:
          "Provides authentication functionality for users."
      },
      {
        title: "Admin Dashboard",
        description:
          "Provides an interface to manage products and store content."
      },
      {
        title: "Image Upload",
        description:
          "Supports product image uploads using cloud storage."
      }
    ],
    technologies: [ "React","Node.js","Express.js","MongoDB","Cloudinary"],
    myRole:
      "Worked on frontend development, backend API integration, database connectivity, product management and image upload functionality.",
    challenges: [
      {
        title: "Frontend and Backend Integration",
        description:
          "Connecting React components with backend APIs to retrieve and manage application data."
      },
      {
        title: "Image Upload Management",
        description:
          "Handling image uploads and integrating cloud storage for production."
      },
      {
        title: "Database Operations",
        description:
          "Implementing CRUD operations to manage product information."
      }
    ],
    learning:
      "Improved my understanding of full-stack application architecture, REST APIs, database operations, authentication and deployment."
  },

  {
    id: 2,
    title: "F6 Gym Website",
    description: "A responsive website for a unisex fitness studio.",
     overview:
      "F6 Gym is a website developed for MR & MRS Unisex Fitness Studio. It provides visitors with information about the gym, services, membership plans and facilities. The website also includes an administration portal for managing selected content and a Fitness Hub containing useful fitness tools.",
    problem:
      "A fitness studio needs a professional online presence where potential members can explore its services, understand membership options and access useful fitness information.",
    objectives: [
      "Build a professional online presence for the fitness studio.",
      "Display gym services and membership plans.",
      "Provide administrators with content management functionality.",
      "Create useful fitness calculation tools.",
      "Develop a responsive experience across devices."
    ],
    features: [
      {
        title: "Gym Information",
        description:
          "Provides information about the fitness studio, its facilities and services."
      },
      {
        title: "Membership Plans",
        description:
          "Displays Monthly, Quarterly, Half-Yearly and Annual membership options."
      },
      {
        title: "Admin Portal",
        description:
          "Allows administrators to manage gallery images and membership information."
      },
      {
        title: "Gallery Management",
        description:
          "Provides functionality to manage and update gym photographs."
      },
      {
        title: "Google Reviews",
        description:
          "Integrates Google reviews and displays reviews that meet the configured rating filter."
      },
      {
        title: "Fitness Hub",
        description:
          "Includes BMI, calorie, protein and hydration tools along with a fitness goal advisor."
      }
    ],
    technologies: ["Next.js","TypeScript","Tailwind CSS","Framer Motion","Shadcn UI","React Hook Form","Zod","Cloudinary","Google Places API"],
    myRole:
      "Worked on website development, responsive UI, membership presentation, admin functionality, content management and fitness calculation tools.",
    challenges: [
      {
        title: "Responsive Design",
        description:
          "Building layouts that work consistently across desktop, tablet and mobile devices."
      },
      {
        title: "Content Management",
        description:
          "Implementing editable membership and gallery content through the admin portal."
      },
      {
        title: "External API Integration",
        description:
          "Integrating Google Places to retrieve and display customer reviews."
      },
      {
        title: "Deployment and Storage",
        description:
          "Understanding production storage requirements and configuring cloud image storage."
      }
    ],
    learning:
      "Improved my knowledge of Next.js, TypeScript, server-side functionality, API integration, authentication and production deployment."
  },

  {
    id: 3,
    title: "Sign Language Glove",
    description: "A project that translates hand gestures into readable output.",
     description:
      "A sensor-based glove prototype designed to translate hand gestures into readable output.",
    overview:
      "The Sign Language Glove is an assistive technology project that explores converting hand gestures into readable information. The concept uses sensors attached to a glove to detect finger movements. A microcontroller processes the sensor readings to identify gestures.",
    problem:
      "Communication can be challenging between people who use sign language and people who do not understand it. This project explores a technology-based approach to making hand gestures easier to interpret.",
    objectives: [
      "Detect different finger movements.",
      "Capture sensor readings from the glove.",
      "Process sensor information using a microcontroller.",
      "Convert recognised gestures into readable output."
    ],
    features: [
      {
        title: "Wearable Glove",
        description:
          "Uses a glove-based design to capture hand movements."
      },
      {
        title: "Gesture Detection",
        description:
          "Uses sensor readings to identify different finger positions."
      },
      {
        title: "Microcontroller Processing",
        description:
          "Processes the sensor input using a microcontroller."
      },
      {
        title: "Readable Output",
        description:
          "Aims to convert recognised gestures into readable information."
      }
    ],
    technologies: ["Arduino","Sensors","Embedded C"],
    myRole:
      "Worked on the development of the glove-based prototype and explored sensor integration with a microcontroller for gesture detection.",

    challenges: [
      {
        title: "Sensor Integration",
        description:
          "Understanding how sensors capture finger movements and produce input readings."
      },
      {
        title: "Microcontroller Programming",
        description:
          "Working with a microcontroller to process sensor input."
      },
      {
        title: "Gesture Recognition",
        description:
          "Exploring how different sensor readings can represent different hand gestures."
      }
    ],
    learning:
      "Gained practical exposure to embedded systems, sensor inputs, microcontrollers and assistive technology."
  }
]
export default projects