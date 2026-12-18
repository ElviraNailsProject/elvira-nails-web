export const siteHeaderConfig = {
  brand: {
    logo: {
      alt: "Elvira",
      href: "/",
    },

    descriptors: {
      home: "NAIL STUDIO & EDUCATION - LEIDERDORP",

      // Exact Instagram names will be added later.
      services: "ELYANAILS95",
      education: "MANI_MENTOR",
    },
  },

  navigation: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "education",
      href: "/education",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Services",
      href: "/services",
    },
    {
      label: "Book Appointment",
      href: "/book-appointment",
    },
    {
      label: "Contact",
      href: "/contact",
    },
    {
      label: "Promo",
      href: "/promotions",
    },
  ],

  primaryCta: {
    label: "Start Education",
    href: "/education",
  },
} as const;

export const siteHeroConfig = {
  title: "Nails that feel like art",
  subtitle:
    "From soft everyday manicures to advanced training for nail artists — welcome to the studio of Elvira, in the heart of Leiderdorp.",

  background: {
    mobile: "/images/hero-mob-dev.png",
    tablet: "/images/hero-tablet-dev.png",
    desktop: "/images/hero-desktop-dev.png",
  },

  primaryCta: {
    label: "Start Your Education",
    href: "/education",
  },
  secondaryCta: {
    label: "Explore the Program",
    href: "/education",
  },
  tertiaryCta: {
    label: "Book a Manicure / Pedicure",
    href: "/book-appointment",
  },
} as const;

export const siteEducationConfig = {
  subtitle: "Education",
  title: "More than a skill.",
  titleAccent: "A profession.",
  firstParagraph:
    "Elvira's training is designed for women who want to do more than learn a technique. It is a complete foundation for working independently — practical knowledge, refined craftsmanship, and the confidence to build your own business.",
  secondParagraph:
    "Every course is one-to-one, unhurried, and centered around your hands. You leave with real skill, a professional starter kit, and continued mentorship as you take on your first clients.",
  primaryCta: {
    label: "View Education Program",
    href: "/education",
  },
  secondaryCta: {
    label: "Meet Elvira →",
    href: "/about",
  },
} as const;

export const siteTheCoreProgramConfig = {
  image: {
    src: "/images/home/theCoreProgram/theCoreProgram.webp",
    alt: "Course training",
  },
  subtitle: "The Core Program",
  title: "Professional Nail Training",
  description:
    "A complete one-to-one program covering manicure, pedicure and the professional practice of running your own studio.",
  checklist: {
    items: [
      "Individual one-to-one training",
      "Manicure and pedicure",
      "Practical hands-on learning",
      "Approximately one month",
      "Beginner-friendly structure",
      "Professional materials included",
      "Post-course support",
      "Certificate of completion",
    ],
    icon: "/icons/check.svg",
  },
  primaryCta: {
    label: "View Training Program",
    href: "/training",
    icon: "/icons/arrow.svg",
  },
} as const;

export const siteWhyElviraConfig = {
  subtitle: "Why Elvira",
  title: "A refined education,",
  titleAccent: "shaped around you.",
  advantages: {
    title: [
      "10+ years of experience",
      "Individual training",
      "Hands-on practice",
      "Professional materials",
      "Support after the course",
    ],
    description: [
      "A decade of professional nail work informs every lesson and every technique taught.",
      "Every course is one-to-one, tailored to your pace, your hands and your goals.",
      "You spend most of the course working with real tools on real hands from day one.",
      "Your starter kit is a curated selection of the same products used in the studio.",
      "Continued guidance while you take your first steps as an independent nail technician.",
    ],
  },
} as const;

export const siteStudentResultsConfig = {
  subtitle: "Student Results",
  title: "From beginner to",
  titleAccent: "confident nail technician.",
  statistics: [
    {
      value: "10+",
      label: "Years experience",
    },
    {
      value: "30+",
      label: "Students trained",
    },
    {
      value: "1:1",
      label: "Personal education",
    },
  ],
  testimonials: [
    {
      id: 1,
      image: {
        src: "/images/home/studentResults/studentResult1.webp",
        alt: "Student work",
      },
      quote:
        "I came in with zero experience and left with a real profession. Elvira teaches with so much patience and precision.",
      studentName: "Sanne D.",
      detail: "Graduate — 2024",
    },
    {
      id: 2,
      image: {
        src: "/images/home/studentResults/studentResult2.webp",
        alt: "Student work",
      },
      quote:
        "The one-to-one format changed everything. I actually understood every step, and now I have my own clients.",
      studentName: "Marta K.",
      detail: "Now self-employed",
    },
    {
      id: 3,
      image: {
        src: "/images/home/studentResults/studentResult3.webp",
        alt: "Student work",
      },
      quote:
        "It's not a workshop, it's a proper education. Everything from technique to how to build a client base.",
      studentName: "Iris V.",
      detail: "Career changer",
    },
    {
      id: 4,
      image: {
        src: "/images/home/studentResults/studentResult4.webp",
        alt: "Student work",
      },
      quote:
        "I came in with zero experience and left with a real profession. Elvira teaches with so much patience and precision.",

      studentName: "Iris V.",
      detail: "Career changer",
    },
    {
      id: 5,
      image: {
        src: "/images/home/studentResults/studentResult5.webp",
        alt: "Student work",
      },
      quote:
        "The one-to-one format changed everything. I actually understood every step, and now I have my own clients.",

      studentName: "Iris V.",
      detail: "Career changer",
    },
    {
      id: 6,
      image: {
        src: "/images/home/studentResults/studentResult6.webp",
        alt: "Student work",
      },
      quote:
        "It's not a workshop, it's a proper education. Everything from technique to how to build a client base.",
      studentName: "Iris V.",
      detail: "Career changer",
    },
  ],
  icon: "/icons/double-quotes.svg",
} as const;
