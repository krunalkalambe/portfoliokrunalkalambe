function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="text-blue-600 font-semibold uppercase tracking-[4px] mb-4">
            About Me
          </p>

          <h1 className="text-5xl font-bold text-slate-900">
            Get to know
            <span className="text-blue-600"> who I am</span>
          </h1>

          <p className="text-slate-600 text-lg mt-6 max-w-3xl mx-auto leading-8">
            I'm a Computer Science Engineering student passionate about
            Full Stack Development. I enjoy creating responsive,
            user-friendly web applications while continuously learning
            modern technologies.
          </p>

        </div>

        {/* Main Grid */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Card */}

          <div className="bg-slate-50 rounded-3xl shadow-lg p-10 hover:shadow-2xl transition duration-300">

            <h2 className="text-3xl font-bold text-slate-900 mb-8">
              Who I Am
            </h2>

            <p className="text-slate-600 leading-8 text-lg">
              Hello! I'm
              <span className="font-semibold text-blue-600">
                {" "}Krunal Kalambe
              </span>,
              a passionate Java Full Stack Developer with a strong
              interest in designing and developing modern web
              applications.
            </p>

            <p className="text-slate-600 leading-8 text-lg mt-6">
              My primary focus is on Java, Spring Boot, React,
              MySQL, and REST APIs. I enjoy transforming ideas
              into scalable, efficient, and user-friendly software
              solutions.
            </p>

            <p className="text-slate-600 leading-8 text-lg mt-6">
              I believe in continuous learning, writing clean code,
              and building applications that create real value.
            </p>

          </div>

          {/* Right Side */}

          <div className="space-y-8">

            {/* Education */}

            <div className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition duration-300">

              <h3 className="text-3xl font-bold text-blue-600 mb-8">
                Education
              </h3>

              <div className="space-y-8">

                {/* B.Tech */}

                <div className="border-l-4 border-blue-600 pl-6">

                  <h4 className="text-xl font-semibold text-slate-900">
                    B.Tech - Computer Science & Engineering
                  </h4>

                  <p className="text-slate-600 mt-2">
                    Tulsiramji Gaikwad Patil College of Engineering &
                    Technology, Nagpur
                  </p>

                  <p className="text-blue-600 font-medium mt-2">
                    Currently Pursuing (Final Year)
                  </p>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">

                    <div className="bg-slate-100 rounded-xl p-4 text-center">
                      <h5 className="font-semibold">Semester I</h5>
                      <p className="text-blue-600 text-xl font-bold mt-2">
                        7.50
                      </p>
                    </div>

                    <div className="bg-slate-100 rounded-xl p-4 text-center">
                      <h5 className="font-semibold">Semester II</h5>
                      <p className="text-blue-600 text-xl font-bold mt-2">
                        7.57
                      </p>
                    </div>

                    <div className="bg-slate-100 rounded-xl p-4 text-center">
                      <h5 className="font-semibold">Semester III</h5>
                      <p className="text-blue-600 text-xl font-bold mt-2">
                        8.05
                      </p>
                    </div>

                    <div className="bg-slate-100 rounded-xl p-4 text-center">
                      <h5 className="font-semibold">Semester IV</h5>
                      <p className="text-blue-600 text-xl font-bold mt-2">
                        8.09
                      </p>
                    </div>

                    <div className="bg-slate-100 rounded-xl p-4 text-center">
                      <h5 className="font-semibold">Semester V</h5>
                      <p className="text-blue-600 text-xl font-bold mt-2">
                        7.71
                      </p>
                    </div>

                    <div className="bg-slate-100 rounded-xl p-4 text-center">
                      <h5 className="font-semibold">Semester VI</h5>
                      <p className="text-blue-600 text-xl font-bold mt-2">
                        7.45
                      </p>
                    </div>

                     <div className="bg-slate-100 rounded-xl p-4 text-center">
                      <h5 className="font-semibold">Semester VII</h5>
                      <p className="text-blue-600 text-xl font-bold mt-2">
                       8.00
                     </p>
                    </div>

                  </div>

                </div>

                {/* HSC */}

                <div className="border-l-4 border-green-500 pl-6">

                  <h4 className="text-xl font-semibold text-slate-900">
                    Higher Secondary Certificate (12th)
                  </h4>

                  <p className="text-slate-600 mt-2">
                    Major Hemant Jakate College, Nagpur
                  </p>

                  <p className="text-green-600 font-semibold mt-2">
                    Percentage : 50.33%
                  </p>

                </div>

                {/* SSC */}

                <div className="border-l-4 border-orange-500 pl-6">

                  <h4 className="text-xl font-semibold text-slate-900">
                    Secondary School Certificate (10th)
                  </h4>

                  <p className="text-slate-600 mt-2">
                    Green City High School, Nagpur
                  </p>

                  <p className="text-orange-600 font-semibold mt-2">
                    Percentage : 71.40%
                  </p>

                </div>

              </div>

            </div>

            {/* Skills */}

            <div className="bg-white border border-slate-200 rounded-3xl shadow-md p-8 hover:shadow-xl transition">

              <h2 className="text-2xl font-bold text-blue-600 mb-5">
                💻 What I Do
              </h2>

              <ul className="space-y-3 text-slate-600 text-lg">

                <li>✔ Java Development</li>

                <li>✔ Spring Boot Backend</li>

                <li>✔ React Frontend</li>

                <li>✔ REST API Development</li>

                <li>✔ MySQL Database</li>

                <li>✔ Responsive Web Design</li>

              </ul>

            </div>

            {/* Goal */}

            <div className="bg-blue-600 rounded-3xl shadow-xl p-8 text-white">

              <h2 className="text-2xl font-bold mb-5">
                🚀 Career Goal
              </h2>

              <p className="leading-8 text-lg">
                My goal is to become a professional Software Engineer,
                contribute to innovative projects, and build scalable,
                impactful applications that solve real-world problems.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  )
}

export default About