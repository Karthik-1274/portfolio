// import Navbar from "./components/Navbar";

// function App() {
//   return (
//     <>
//       <Navbar />

//       {/* <section className="vh-100 d-flex align-items-center hero">
//         <div className="container">
//           <h1 className="fw-bold display-3 mb-3 fade-up">
//             Hi, I’m <span className="text-gradient">Karthik</span>
//           </h1>

//           <p className="fs-4 text-secondary mb-4 fade-up">
//             AIML Student building intelligent & scalable web applications
//           </p>

//           <div className="d-flex gap-3 fade-up">
//             <a href="#projects" className="btn btn-primary btn-lg">
//               View Projects
//             </a>
//             <a href="#contact" className="btn btn-outline-light btn-lg">
//               Contact Me
//             </a>
//           </div>
//         </div>
//       </section> */}
//       <section className="vh-100 d-flex align-items-center hero">
//         <div className="container">
//           <h1 className="fw-bold display-2 mb-4 fade-up">
//             I build <span className="text-gradient">real-world</span>
//             <br />
//             AI & web applications.
//           </h1>

//           <p
//             className="fs-5 text-secondary mb-4 fade-up"
//             style={{ maxWidth: "600px" }}
//           >
//             From machine learning models to full-stack web apps — I focus on
//             building things that actually work in production.
//           </p>

//           <a href="#projects" className="btn btn-primary btn-lg fade-up">
//             See My Work ↓
//           </a>
//         </div>
//       </section>
//       <div className="section-divider"></div>
//       <section id="projects" className="py-5">
//         <div className="container">
//           <h2 className="fw-bold mb-4">Selected Projects</h2>

//           <div className="row g-4">
//             {/* ================= PROJECT 1 ================= */}
//             <div className="col-md-6">
//               <div className="card h-100 bg-dark text-white border-secondary">
//                 <div className="card-body">
//                   <h4 className="card-title fw-bold">
//                     Dog Breed Prediction System
//                   </h4>

//                   <p className="card-text text-secondary mt-3">
//                     Designed and deployed an end-to-end deep learning system
//                     that classifies 120+ dog breeds from images using a trained
//                     TensorFlow model.
//                   </p>

//                   <ul className="text-secondary small mt-3">
//                     <li>Built a complete ML inference pipeline</li>
//                     <li>Flask backend for real-time predictions</li>
//                     <li>Deployed publicly on Hugging Face</li>
//                     <li>Supports confidence-based outputs</li>
//                   </ul>
//                 </div>

//                 <div className="card-footer border-secondary d-flex gap-2">
//                   <a
//                     href="#"
//                     className="btn btn-outline-primary btn-sm"
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     Live Demo
//                   </a>
//                   <a
//                     href="#"
//                     className="btn btn-outline-light btn-sm"
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     GitHub
//                   </a>
//                 </div>
//               </div>
//             </div>

//             {/* ================= PROJECT 2 ================= */}
//             <div className="col-md-6">
//               <div className="card h-100 bg-dark text-white border-secondary">
//                 <div className="card-body">
//                   <h4 className="card-title fw-bold">
//                     High-Performance Image Viewer
//                   </h4>

//                   <p className="card-text text-secondary mt-3">
//                     A React-based image viewing application designed to
//                     efficiently display and manage large image collections with
//                     a clean UI.
//                   </p>

//                   <ul className="text-secondary small mt-3">
//                     <li>Component-driven React architecture</li>
//                     <li>Optimized rendering for large datasets</li>
//                     <li>Responsive layout for all screen sizes</li>
//                     <li>Deployed frontend with modern tooling</li>
//                   </ul>
//                 </div>

//                 <div className="card-footer border-secondary d-flex gap-2">
//                   <a
//                     href="#"
//                     className="btn btn-outline-primary btn-sm"
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     Live Demo
//                   </a>
//                   <a
//                     href="#"
//                     className="btn btn-outline-light btn-sm"
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     GitHub
//                   </a>
//                 </div>
//               </div>
//             </div>

//             {/* ================= PROJECT 3 ================= */}
//             <div className="col-md-6">
//               <div className="card h-100 bg-dark text-white border-secondary">
//                 <div className="card-body">
//                   <h4 className="card-title fw-bold">
//                     MindPal – AI Mental Health Assistant
//                   </h4>

//                   <p className="card-text text-secondary mt-3">
//                     An AI-powered web application focused on providing
//                     interactive mental health guidance and emotional support
//                     through intelligent responses.
//                   </p>

//                   <ul className="text-secondary small mt-3">
//                     <li>Structured backend with Flask</li>
//                     <li>Designed for future LLM integration</li>
//                     <li>User-focused conversational flow</li>
//                     <li>Expandable feature architecture</li>
//                   </ul>
//                 </div>

//                 <div className="card-footer border-secondary d-flex gap-2">
//                   <a
//                     href="#"
//                     className="btn btn-outline-primary btn-sm"
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     Live Demo
//                   </a>
//                   <a
//                     href="#"
//                     className="btn btn-outline-light btn-sm"
//                     target="_blank"
//                     rel="noreferrer"
//                   >
//                     GitHub
//                   </a>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       <div className="section-divider"></div>
//       <section id="about" className="py-5">
//         <div className="container">
//           <h2 className="fw-bold mb-4">About Me</h2>

//           <p className="fs-5 text-secondary" style={{ maxWidth: "750px" }}>
//             I’m{" "}
//             <span className="text-white fw-semibold">
//               Nandikanti Karthik Kumar
//             </span>
//             , an AIML-focused developer who enjoys building real-world
//             applications that combine machine learning with modern web
//             technologies.
//           </p>

//           <p className="text-secondary" style={{ maxWidth: "750px" }}>
//             I’ve worked on projects ranging from deep learning–based image
//             classification systems to full-stack web applications. I’m
//             particularly interested in AI-driven products, performance-focused
//             frontend development, and deploying systems that work reliably in
//             production.
//           </p>
//         </div>
//       </section>

//       <div className="section-divider"></div>
//       <section id="skills" className="py-5 bg-dark">
//   <div className="container">
//     <h2 className="fw-bold mb-4">Skills</h2>

//     <div className="row g-3">

//       <div className="col-md-3 col-6">
//         <div className="skill-pill">Python</div>
//       </div>

//       <div className="col-md-3 col-6">
//         <div className="skill-pill">Java</div>
//       </div>

//       <div className="col-md-3 col-6">
//         <div className="skill-pill">JavaScript</div>
//       </div>

//       <div className="col-md-3 col-6">
//         <div className="skill-pill">React</div>
//       </div>

//       <div className="col-md-3 col-6">
//         <div className="skill-pill">Flask</div>
//       </div>

//       <div className="col-md-3 col-6">
//         <div className="skill-pill">Machine Learning</div>
//       </div>

//       <div className="col-md-3 col-6">
//         <div className="skill-pill">TensorFlow</div>
//       </div>

//       <div className="col-md-3 col-6">
//         <div className="skill-pill">HTML & CSS</div>
//       </div>

//     </div>
//   </div>
// </section>

//       <div className="section-divider"></div>
//       <section id="contact" className="py-5 bg-dark">
//         <div className="container">
//           <h2 className="fw-bold mb-3">Contact</h2>

//           <p className="text-secondary">
//             Interested in collaborating or hiring? Let’s connect.
//           </p>

//           <div className="mt-3">
//             <p>
//               Email: <span className="text-white">yourmail@gmail.com</span>
//             </p>
//             <p>
//               GitHub:{" "}
//               <a href="#" className="text-decoration-none">
//                 github.com/yourusername
//               </a>
//             </p>
//             <p>
//               LinkedIn:{" "}
//               <a href="#" className="text-decoration-none">
//                 linkedin.com/in/yourprofile
//               </a>
//             </p>
//           </div>

//           <a href="/resume.pdf" className="btn btn-primary mt-3" download>
//             Download Resume
//           </a>
//         </div>
//       </section>
//       <footer className="py-3 text-center text-secondary">
//         © 2026 Nandikanti Karthik Kumar. All rights reserved.
//       </footer>
//     </>
//   );
// }

// export default App;

import Navbar from "./components/Navbar";
import Reveal from "./components/Reveal";

function App() {
  return (
    <>
      <Navbar />

      {/* ================= HERO ================= */}
      <section className="vh-100 d-flex align-items-center hero">
        <div className="container">
          <Reveal>
            <h1 className="fw-bold display-2 mb-4">
              I build <span className="text-gradient">real-world</span>
              <br />
              AI & web applications.
            </h1>
          </Reveal>

          <Reveal>
            <p
              className="fs-5 text-secondary mb-4"
              style={{ maxWidth: "600px" }}
            >
              From machine learning models to full-stack web apps — I focus on
              building things that actually work in production.
            </p>
          </Reveal>

          <Reveal>
            <a href="#projects" className="btn btn-primary btn-lg">
              See My Work ↓
            </a>
          </Reveal>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="py-5">
        <div className="container">
          <Reveal>
            <h2 className="fw-bold mb-4">Selected Projects</h2>
          </Reveal>

          <div className="row g-4">
            {/* PROJECT 1 */}
            <div className="col-lg-4 col-md-6 col-12">
              <Reveal>
                <div className="card h-100 bg-dark text-white border-secondary d-flex flex-column">
                  <div className="card-body">
                    <h4 className="fw-bold">Dog Breed Prediction System</h4>

                    <p className="text-secondary mt-3">
                      Designed and deployed an end-to-end deep learning system
                      that classifies 120+ dog breeds using a TensorFlow model.
                    </p>

                    <ul className="text-secondary small">
                      <li>ML inference pipeline</li>
                      <li>Flask backend</li>
                      <li>Deployed on Hugging Face</li>
                    </ul>
                  </div>

                  <div className="card-footer border-secondary d-flex gap-2">
                    <a className="btn btn-outline-primary btn-sm">Live Demo</a>
                    <a className="btn btn-outline-light btn-sm">GitHub</a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* PROJECT 2 */}
            <div className="col-lg-4 col-md-6 col-12">
              <Reveal>
                <div className="card h-100 bg-dark text-white border-secondary d-flex flex-column">
                  <div className="card-body">
                    <h4 className="fw-bold">High-Performance Image Viewer</h4>

                    <p className="text-secondary mt-3">
                      React-based image viewer optimized to handle large image
                      collections smoothly across devices.
                    </p>

                    <ul className="text-secondary small">
                      <li>Optimized rendering</li>
                      <li>Responsive UI</li>
                      <li>Modern React architecture</li>
                    </ul>
                  </div>

                  <div className="card-footer border-secondary d-flex gap-2">
                    <a className="btn btn-outline-primary btn-sm">Live Demo</a>
                    <a className="btn btn-outline-light btn-sm">GitHub</a>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* PROJECT 3 */}
            <div className="col-lg-4 col-md-6 col-12">
              <Reveal>
                <div className="card h-100 bg-dark text-white border-secondary d-flex flex-column">
                  <div className="card-body">
                    <h4 className="fw-bold">
                      MindPal – AI Mental Health Assistant
                    </h4>

                    <p className="text-secondary mt-3">
                      AI-powered mental health support web application focused
                      on interactive guidance and conversational UX.
                    </p>

                    <ul className="text-secondary small">
                      <li>Flask backend</li>
                      <li>LLM-ready architecture</li>
                      <li>User-focused design</li>
                    </ul>
                  </div>

                  <div className="card-footer border-secondary d-flex gap-2">
                    <a className="btn btn-outline-primary btn-sm">Live Demo</a>
                    <a className="btn btn-outline-light btn-sm">GitHub</a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-5">
  <div className="container">
    <Reveal>
      <h2 className="fw-bold mb-4">About Me</h2>
    </Reveal>

    <Reveal>
      <p className="fs-5 text-secondary" style={{ maxWidth: "750px" }}>
        I’m{" "}
        <span className="text-white fw-semibold">
          Nandikanti Karthik Kumar
        </span>
        , a B.Tech CSE (AI & ML) student with a strong interest in building
        scalable AI-driven and full-stack web applications.
      </p>
    </Reveal>

    <Reveal>
      <p className="text-secondary" style={{ maxWidth: "750px" }}>
        I’ve worked across machine learning pipelines, deep learning systems,
        and modern web stacks, with hands-on experience in developing and
        deploying production-ready applications.
      </p>
    </Reveal>

    <Reveal>
      <p className="text-secondary" style={{ maxWidth: "750px" }}>
        I’m actively seeking internship opportunities in{" "}
        <span className="text-white">
          AI/ML, Java, and Full-Stack Web Development
        </span>{" "}
        and I’m open to remote, hybrid, or on-site roles.
      </p>
    </Reveal>
  </div>
</section>


      <div className="section-divider"></div>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="py-5 bg-dark">
        <div className="container">
          <Reveal>
            <h2 className="fw-bold mb-4">Skills</h2>
          </Reveal>

          <Reveal>
            <div className="row g-3">
              {[
                "Python",
                "Java",
                "JavaScript",
                "React",
                "Flask",
                "Machine Learning",
                "TensorFlow",
                "HTML & CSS",
              ].map((skill) => (
                <div key={skill} className="col-md-3 col-6">
                  <div className="skill-pill">{skill}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <div className="section-divider"></div>
      <section id="experience" className="py-5">
        <div className="container">
          <h2 className="fw-bold mb-4">Experience</h2>

          <div className="mb-4">
            <h5 className="fw-semibold">Data Analyst Intern</h5>
            <p className="text-secondary mb-1">
              GenAI Powered Data Analytics · Aug 2025
            </p>
            <ul className="text-secondary">
              <li>Performed exploratory data analysis and risk profiling</li>
              <li>Built AI models to predict delinquency trends</li>
              <li>Created data stories for business decision-making</li>
            </ul>
          </div>

          <div>
            <h5 className="fw-semibold">Machine Learning Intern</h5>
            <p className="text-secondary mb-1">
              AICTE – AIML Virtual Internship
            </p>
            <ul className="text-secondary">
              <li>Worked on ML pipelines and model optimization</li>
              <li>Hands-on experience with data preprocessing workflows</li>
            </ul>
          </div>
        </div>
      </section>
      <div className="section-divider"></div>
      {/* ================= CONTACT ================= */}
      <section id="contact" className="py-5 bg-dark">
        <div className="container">
          <Reveal>
            <h2 className="fw-bold mb-3">Contact</h2>
          </Reveal>

          <Reveal>
            <p className="text-secondary mb-4">
              Want to collaborate, hire, or discuss a project? I’m always open
              to meaningful conversations.
            </p>
          </Reveal>

          <Reveal>
            <div className="mb-4">
              <p>
                📧{" "}
                <span className="text-white">
                  {" "}
                  nandikantikarthikkumar@gmail.com
                </span>
              </p>
              <p>
                💻{" "}
                <a href="#" className="text-decoration-none">
                  github.com/Karthik-1274
                </a>
              </p>
              <p>
                🔗{" "}
                <a href="#" className="text-decoration-none">
                  linkedin.com/in/Nandikanti-Karthik-Kumar
                </a>
              </p>
            </div>
          </Reveal>

          <Reveal>
            <a href="/resume.pdf" className="btn btn-primary">
              Download Resume
            </a>
          </Reveal>
        </div>
      </section>

      <footer className="py-3 text-center text-secondary">
        © 2026 Nandikanti Karthik Kumar. All rights reserved.
      </footer>
    </>
  );
}

export default App;
