import {
  FaJava,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaCss3Alt,
} from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
  SiJavascript,
  SiTailwindcss,
  SiHtml5,
} from "react-icons/si";

const skills = [
  {
    name: "Java",
    icon: <FaJava />,
    level: "Advanced",
  },
  {
    name: "Spring Boot",
    icon: <SiSpringboot />,
    level: "Intermediate",
  },
  {
    name: "React",
    icon: <FaReact />,
    level: "Intermediate",
  },
  {
    name: "JavaScript",
    icon: <SiJavascript />,
    level: "Intermediate",
  },
  {
    name: "HTML5",
    icon: <SiHtml5 />,
    level: "Advanced",
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt />,
    level: "Advanced",
  },
  {
    name: "MySQL",
    icon: <SiMysql />,
    level: "Intermediate",
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
    level: "Intermediate",
  },
  {
    name: "Git",
    icon: <FaGitAlt />,
    level: "Intermediate",
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
    level: "Intermediate",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-slate-50 min-h-screen py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="uppercase tracking-[4px] text-blue-600 font-semibold mb-4">
            My Skills
          </p>

          <h1 className="text-5xl font-bold text-slate-900">
            Technologies
            <span className="text-blue-600"> I Work With</span>
          </h1>

          <p className="text-slate-600 text-lg mt-6 max-w-3xl mx-auto leading-8">
            I enjoy learning modern technologies and using them to
            build responsive, scalable, and user-friendly web
            applications.
          </p>

        </div>

        {/* Skills Grid */}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">

          {skills.map((skill, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-md hover:shadow-2xl transition duration-300 hover:-translate-y-3 p-8 text-center group"
            >

              <div className="flex justify-center">

                <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-5xl group-hover:bg-blue-600 group-hover:text-white transition">

                  {skill.icon}

                </div>

              </div>

              <h2 className="mt-6 text-2xl font-bold text-slate-800">
                {skill.name}
              </h2>

              <p className="text-slate-500 mt-3">
                {skill.level}
              </p>

              <div className="w-full bg-slate-200 rounded-full h-2 mt-6">

                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{
                    width:
                      skill.level === "Advanced"
                        ? "90%"
                        : "75%",
                  }}
                ></div>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom Section */}

        <div className="mt-24 bg-white rounded-3xl shadow-lg p-10">

          <h2 className="text-3xl font-bold text-center text-slate-900 mb-8">
            What I Love Building
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="text-center">

              <div className="text-5xl mb-4">
                💻
              </div>

              <h3 className="font-bold text-xl text-slate-800">
                Frontend
              </h3>

              <p className="text-slate-600 mt-3">
                Responsive interfaces using React,
                HTML, CSS and Tailwind CSS.
              </p>

            </div>

            <div className="text-center">

              <div className="text-5xl mb-4">
                ⚙️
              </div>

              <h3 className="font-bold text-xl text-slate-800">
                Backend
              </h3>

              <p className="text-slate-600 mt-3">
                REST APIs and scalable backend
                applications using Java &
                Spring Boot.
              </p>

            </div>

            <div className="text-center">

              <div className="text-5xl mb-4">
                🗄️
              </div>

              <h3 className="font-bold text-xl text-slate-800">
                Database
              </h3>

              <p className="text-slate-600 mt-3">
                Database design and management
                with MySQL.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;