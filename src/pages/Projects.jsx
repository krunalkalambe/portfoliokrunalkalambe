import portfolioImage from "../assets/portfolio.png";

const projects = [
  {
    title: "Portfolio Website",
    tech: ["React", "Tailwind CSS", "JavaScript"],
    description:
      "A modern and responsive personal portfolio website built with React and Tailwind CSS. It showcases my skills, projects, education, resume, and contact information with a clean and user-friendly interface.",
    github: "https://github.com/krunalkalambe",
    live: "#",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="min-h-screen bg-slate-50 py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="uppercase tracking-[4px] text-blue-600 font-semibold mb-4">
            My Project
          </p>

          <h1 className="text-5xl font-bold text-slate-900">
            Featured
            <span className="text-blue-600"> Project</span>
          </h1>

          <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg leading-8">
            A personal portfolio website developed using modern web
            technologies to showcase my skills, projects, resume,
            and contact information.
          </p>

        </div>

        {/* Project Card */}

        {projects.map((project, index) => (

          <div
            key={index}
            className="bg-white rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
          >

            {/* Project Screenshot */}

            <div className="overflow-hidden">

              <img
                src={portfolioImage}
                alt="Portfolio Website"
                className="w-full h-72 object-cover hover:scale-105 transition duration-500"
              />

            </div>

            {/* Content */}

            <div className="p-10">

              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                {project.title}
              </h2>

              <p className="text-slate-600 text-lg leading-8">
                {project.description}
              </p>

              {/* Tech Stack */}

              <div className="flex flex-wrap gap-3 mt-8">

                {project.tech.map((item, i) => (

                  <span
                    key={i}
                    className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {item}
                  </span>

                ))}

              </div>

              {/* Buttons */}

              <div className="flex flex-wrap gap-5 mt-10">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition duration-300"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-xl font-semibold transition duration-300"
                >
                  Live Demo
                </a>

              </div>

            </div>

          </div>

        ))}

      </div>
    </section>
  );
}

export default Projects;