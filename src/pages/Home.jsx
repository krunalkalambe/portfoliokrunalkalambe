import profile from "../assets/profile.jpeg";

function Home() {
  return (
    <section
      id="home"
      className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 flex items-center pt-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Side */}
        <div>

          <span className="inline-block bg-blue-100 text-blue-700 px-5 py-2 rounded-full text-sm font-semibold mb-6">
            👋 Available for Full Stack Developer Roles
          </span>

          <h2 className="text-2xl text-slate-700 font-medium mb-2">
            Hello, I'm
          </h2>

          <h1 className="text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight">
            Krunal
            <span className="text-blue-600"> Kalambe</span>
          </h1>

          <h3 className="mt-6 text-3xl font-bold text-slate-700">
            Java Full Stack Developer
          </h3>

          <p className="mt-8 text-lg text-slate-600 leading-9 max-w-xl">
            Passionate Computer Science Engineering student with strong
            knowledge of Java, Spring Boot, React, MySQL, and modern web
            technologies. I enjoy building responsive web applications and
            solving real-world problems through clean and scalable code.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <button
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition duration-300 shadow-lg hover:shadow-xl"
            >
              Contact Me
            </button>

            <a
              href="/resume.pdf"
              download="Krunal_Kalambe_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-xl font-semibold transition duration-300"
            >
              Download Resume
            </a>

          </div>

          {/* Quick Info */}

          <div className="grid grid-cols-3 gap-6 mt-14">

            <div className="bg-white rounded-xl shadow-md p-5 text-center">
              <h2 className="text-3xl font-bold text-blue-600">8+</h2>
              <p className="text-slate-500 mt-2">Technologies</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-5 text-center">
              <h2 className="text-3xl font-bold text-blue-600">5+</h2>
              <p className="text-slate-500 mt-2">Projects</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-5 text-center">
              <h2 className="text-3xl font-bold text-blue-600">100%</h2>
              <p className="text-slate-500 mt-2">Dedication</p>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="flex justify-center">

          <div className="relative">

            <div className="absolute -inset-3 bg-blue-200 rounded-full blur-2xl opacity-40"></div>

            <img
              src={profile}
              alt="Krunal Kalambe"
              className="relative w-80 h-80 lg:w-[420px] lg:h-[420px] rounded-full object-cover border-8 border-white shadow-2xl hover:scale-105 transition duration-500"
            />

          </div>

        </div>

      </div>
    </section>
  );
}

export default Home;