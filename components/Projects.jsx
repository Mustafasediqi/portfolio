import ProjectCard from "./ProjectCard";

const projects = [
  {
    number: "01",
    title: "ZurLuxe",
    category: "MULTI-VENDOR E-COMMERCE",
    description:
      "Online jewelry marketplace supporting multiple vendors, built with Django and PostgreSQL, integrated with Stripe for payments.",
    stack: [
      "Django",
      "PostgreSQL",
      "Stripe",
      "Python",
    ],
    images: [
      "/zurluxhero.jpeg",
      "/zurluxitem.jpeg",
      "/zurluxsearch.jpeg",
      "/zurlux_image2.jpeg",
      "/zurluxabout.jpeg",
    ],
    link: "#",
  },

  {
  number: "02",
  title: "AI Investment OS",
  category: "AI TRADING DASHBOARD",
  description:
    "Full-stack AI-powered investment operating system tracking crypto, forex, and metals data with live market insights, watchlists, price snapshots, and interactive charts.",
  stack: [
    "Next.js",
    "Django",
    "PostgreSQL",
    "CoinGecko API",
    "AI Agents",
  ],
  images: [
    "/Aidashboard.jfif",
    "/Investment Dashboard.jfif",
  ],
  link: "https://github.com/Mustafasediqi/ai-investment-os",
},

  {
    number: "03",
    title: "Evercove",
    category: "SUSTAINABILITY COMPANY WEBSITE",
    description:
      "Production website for a sustainability consultancy. Built the complete frontend architecture, backend integration, responsive UI, and animations from the ground up.",
    stack: [
      "Next.js",
      "Tailwind CSS",
      "Prisma",
      "Framer Motion",
    ],
    images: [
      "/evercovehero.jpeg",
      "/evercove.jpeg",
    ],
    link: "#",
  },
];


export default function Projects() {
  return (
    <section
      id="projects"
      className="
      w-full
      bg-gradient-to-b
      from-[#0a0c0f]
      to-[#13171e]
      py-24
      border-t
      border-white/[0.02]
      scroll-mt-24
      "
    >

      <div className="max-w-7xl mx-auto">


        {/* Header */}

        <div className="
        flex
        items-center
        justify-between
        mb-8
        px-6
        md:px-12
        ">


          <div className="space-y-1">

            <span
              className="
              block
              text-xs
              font-mono
              uppercase
              tracking-[0.25em]
              text-zinc-500
              "
            >
              // Portfolio Showroom
            </span>


            <h2
              className="
              text-2xl
              md:text-4xl
              font-black
              uppercase
              tracking-tight
              text-white
              "
            >
              Selected Projects
            </h2>

          </div>



          <a
            href="https://github.com/Mustafasediqi"
            target="_blank"
            rel="noopener noreferrer"

            className="
            text-xs
            font-mono
            tracking-widest
            text-zinc-500
            hover:text-amber-400
            transition-colors
            duration-300
            "
          >
            VIEW ALL PROJECTS →
          </a>


        </div>



        {/* Project Cards */}

        <div className="flex flex-col">

          {projects.map((project, index) => (

            <ProjectCard

              key={project.number}

              index={index}

              {...project}

            />

          ))}

        </div>


      </div>


    </section>
  );
}