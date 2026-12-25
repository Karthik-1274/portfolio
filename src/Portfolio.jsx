import profile from './profile.jpeg'
import Works from './Works';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function PortfolioPreview() {
  const navigate = useNavigate();
  return (
  <>
    {/* <div className="min-h-screen bg-gradient-to-br from-[#0b1020] via-[#121933] to-[#1b1440] text-white overflow-x-hidden"> */}
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-[#070b1a] via-[#0b1020] to-[#1a1040] text-white">
        {/* <div className="fixed inset-0 -z-10 overflow-hidden">

    <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-violet-500/20 blur-[180px] rounded-full"></div>

    <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/20 blur-[180px] rounded-full"></div>

    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/10 blur-[160px] rounded-full"></div>

  </div> */}
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-black/20 border-b border-white/10 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            {/* Mr KK */}
            N Karthik
          </h1>

          <div className="hidden md:flex gap-8 text-sm text-gray-300">
            <a href="#home" className="hover:text-violet-400 transition text-decoration-none">Home</a>
            <a href="#about" className="hover:text-violet-400 transition text-decoration-none">About</a>
            <a href="#projects" className="hover:text-violet-400 transition text-decoration-none">Projects</a>
            <a href="#skills" className="hover:text-violet-400 transition text-decoration-none">Skills</a>
            <a href="#contact" className="hover:text-violet-400 transition text-decoration-none">Contact</a>
            {/* <a href="#" className="hover:text-violet-400 transition text-decoration-none">Works</a> */}
            <Link
  to="/works"
  className="hover:text-violet-400 transition text-decoration-none"
>
  Works
</Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="max-w-7xl mx-auto px-6 pt-40 pb-24 grid md:grid-cols-2 gap-16 items-center"
      >
        {/* LEFT CONTENT */}
        <div>
          <p className="text-violet-400 font-semibold mb-4 tracking-widest">
            FULL STACK DEVELOPER
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Building
            <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              {" "}Web
            </span>
            <br />
            Experiences.
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed max-w-xl mb-8">
            Passionate about AI, Flask, TensorFlow, AR/VR experiences,
            and modern full-stack web development.
            I build real-world applications with beautiful interfaces and scalable systems.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button  onClick={() => navigate("/works")} className="px-7 py-3 rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 hover:scale-105 transition-all duration-300 shadow-2xl shadow-violet-500/30 font-semibold">
              View Projects
            </button>

            <button className="px-7 py-3 rounded-2xl border border-violet-400/40 bg-white/5 hover:bg-white/10 transition font-semibold">
              Download Resume
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative flex justify-center">
          <div className="absolute w-80 h-80 bg-violet-500/30 blur-[120px] rounded-full"></div>

          <div className="relative w-[340px] h-[420px] rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden shadow-2xl shadow-violet-500/20 hover:-translate-y-2 transition-all duration-500">
            <img
              src={profile}
              alt="profile"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-6">
              <h2 className="text-2xl font-bold">N Karthik</h2>
              <p className="text-violet-300 mt-1">Full Stack Developer</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-violet-300 to-blue-300 bg-clip-text text-transparent">
              About Me
            </h2>

            <p className="text-gray-300 leading-relaxed text-lg">
              I’m an AIML student passionate about building AI-powered
              applications, immersive AR/VR experiences, and modern web systems.
              I have worked on projects including Wisda Energy Admin Panel,
              SS Builders AR/VR experiences, NICE School internship projects,
              and an AI-based Dog Breed Prediction System.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-violet-500/20 to-blue-500/20 p-6 rounded-3xl border border-white/10">
              <h3 className="text-4xl font-black mb-2">10+</h3>
              <p className="text-gray-300">Projects Built</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 p-6 rounded-3xl border border-white/10">
              <h3 className="text-4xl font-black mb-2">AI</h3>
              <p className="text-gray-300">ML Applications</p>
            </div>

            <div className="bg-gradient-to-br from-violet-500/20 to-pink-500/20 p-6 rounded-3xl border border-white/10">
              <h3 className="text-4xl font-black mb-2">360°</h3>
              <p className="text-gray-300">AR/VR Experiences</p>
            </div>

            <div className="bg-gradient-to-br from-blue-500/20 to-indigo-500/20 p-6 rounded-3xl border border-white/10">
              <h3 className="text-4xl font-black mb-2">Full Stack</h3>
              <p className="text-gray-300">Development</p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-4 bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg">
            Real-world applications and immersive experiences.
          </p>
        </div>

        {/* <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Dog Breed Prediction",
              desc: "AI web app using Flask & TensorFlow.",
            },
            {
              title: "Wisda Energy",
              desc: "Admin panel & responsive website.",
            },
            {
              title: "SS Builders AR/VR",
              desc: "360° immersive real estate experience.",
            },
          ].map((project, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-3 transition-all duration-500 backdrop-blur-xl"
            >
              <div className="h-52 bg-gradient-to-br from-violet-500/20 to-blue-500/20"></div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-violet-300 transition">
                  {project.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div> */}
        <div className="grid md:grid-cols-3 gap-8">

  {[
       {
  title: "SSVD Events",
  image: "/projects/ssvd.png",
  desc: "Real-world image management platform enabling structured browsing of large image collections through responsive and user-friendly interfaces.",
  tech: ["HTML5", "CSS3","Flask", "JavaScript", "Responsive Design"],
  github: "https://github.com/Karthik-1274/image-viewer-frontend",
  live: "https://shreesiddhivinayakaflowerdecorations.netlify.app",
},
    {
  title: "Black & Bold Media",
  image: "/projects/bnb-home.png",
  desc: "Modern digital agency website developed from a Figma design, featuring animated homepage sections, interactive particle effects, case study showcases, team profiles, and enquiry forms across multiple pages.",
  tech: ["PHP","MySQL", "JavaScript", "HTML5", "CSS3", "CSS Animations"],
  github: "#",
  live: "https://www.blacknbold.in",
},
{
  title: "Zenway Spaces",
  image: "/projects/zenway.png",
  desc: "Professional interior design and execution platform showcasing full home interiors, modular kitchens, wardrobes, 3D visualizations, and turnkey projects with a modern, user-friendly experience.",
  tech: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3"],
  github: "#",
  live: "https://www.zenwayspaces.com",
},

    // {
    //   title: "SS Builders AR/VR",
    //   image: "/projects/ssbuilders.png",
    //   desc: "Immersive 360° virtual tours with hotspot navigation and interactive real-estate experiences.",
    //   tech: ["AR/VR", "JavaScript", "360 Tours"],
    //   github: "https://github.com/Karthik-1274/ssbuild",
    //   live: "https://ssb.free.je/",
    // },
 
    {
  title: "NICE School",
  image: "/projects/nice.png",
  desc: "Comprehensive school management and educational platform designed to streamline academic operations, student information management, announcements, admissions, and parent communication through a responsive web interface.",
  tech: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
  github: "#",
  live: "https://niceschool.org",
},
 {
      title: "Wisda Energy",
      image: "/projects/wisda.png",
      desc: "Developed and maintained admin panel, responsive website, content management features and UI enhancements.",
      tech: ["PHP", "MySQL", "JavaScript"],
      github: "https://github.com/Karthik-1274/Wisda-Energy",
      live: "https://www.wisda.in/",
    },
{
      title: "Dog Breed Prediction",
      image: "/projects/dogbreed.png",
      desc: "AI-powered application that predicts dog breeds using TensorFlow and Flask with confidence scores and prediction history.",
      tech: ["Flask", "TensorFlow", "SQLite"],
      github: "https://github.com/Karthik-1274/Full-Stack_MiniProject",
      live: "https://huggingface.co/spaces/Karthik-1274/FullStack-miniproject",
    }
  ].map((project, index) => (

    <div key={index} className="group bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl hover:-translate-y-3 hover:border-blue-400/30 transition-all duration-500" > {/* PROJECT IMAGE */} <div className="h-56 overflow-hidden"> <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" /> </div> {/* CONTENT */} <div className="p-6"> <h3 className="text-2xl font-bold text-white mb-3"> {project.title} </h3> <p className="text-gray-400 text-sm leading-relaxed mb-5"> {project.desc} </p> {/* TECH STACK */} <div className="flex flex-wrap gap-2 mb-6"> {project.tech.map((item, i) => ( <span key={i} className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 text-xs border border-blue-500/20" > {item} </span> ))} </div> {/* BUTTONS */} <div className="flex gap-3">
       {/* <a href={project.github} target="_blank" className="px-4 py-2 rounded-xl border border-white/10 hover:border-blue-400/40 text-sm text-decoration-none " > GitHub </a> */}
        <a href={project.live} target="_blank" className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 text-sm text-white text-decoration-none" > Live Demo </a> </div> </div> </div>

  ))}

</div>

{/* VIEW MORE */}

<div className="text-center mt-14">

  <button
  onClick={() => navigate("/works")}
    className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/40 hover:bg-white/10 transition-all duration-300"
  >
    View All Projects →
  </button>

</div>
 
      </section>

<section
  id="skills"
  className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#070b1a] via-[#0b1020] to-[#1a1040] px-6 py-28"
>
  {/* BACKGROUND GLOW */}
  <div className="absolute top-20 left-20 w-72 h-72 bg-violet-500/20 blur-[140px] rounded-full"></div>
  <div className="absolute bottom-20 right-20 w-72 h-72 bg-blue-500/20 blur-[140px] rounded-full"></div>

  <div className="relative z-10 max-w-6xl mx-auto">
    
    {/* HEADING */}
    <div className="text-center mb-24">
      <p className="uppercase tracking-[0.3em] text-violet-400 text-sm mb-4">
        My Expertise
      </p>

      <h2 className="text-5xl md:text-7xl font-black leading-tight bg-gradient-to-r from-violet-300 via-blue-300 to-cyan-300 bg-clip-text text-transparent">
        Skills & Technologies
      </h2>

      <p className="text-gray-400 mt-8 text-lg max-w-3xl mx-auto leading-relaxed">
        Building AI-powered applications, immersive AR/VR experiences,
        and scalable modern full-stack systems with elegant interfaces.
      </p>
    </div>

    {/* BENTO GRID */}
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

      {/* FRONTEND */}
      <div className="group relative overflow-hidden rounded-[32px] bg-white/5 backdrop-blur-2xl p-10 border border-white/10 hover:-translate-y-3 transition-all duration-500 shadow-[0_0_50px_rgba(139,92,246,0.08)]">
        
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-blue-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

        <div className="relative z-10">
          {/* <div className="w-20 h-20 rounded-3xl bg-violet-500/20 flex items-center justify-center text-4xl shadow-lg shadow-violet-500/20 mb-8">
            💻
          </div> */}

          <h3 className="text-3xl font-bold text-white mb-4">
            Frontend
          </h3>

          <p className="text-gray-400 leading-relaxed mb-8">
            Creating responsive and visually immersive interfaces
            with smooth user experiences and modern animations.
          </p>

          <div className="text-violet-300 font-medium leading-9">
            React • JavaScript • Tailwind • HTML • CSS
          </div>
        </div>
      </div>

      {/* AI/ML */}
      <div className="group relative overflow-hidden rounded-[32px] bg-white/5 backdrop-blur-2xl p-10 border border-white/10 hover:-translate-y-3 transition-all duration-500 shadow-[0_0_50px_rgba(34,211,238,0.08)]">
        
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-violet-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

        <div className="relative z-10">
          {/* <div className="w-20 h-20 rounded-3xl bg-cyan-500/20 flex items-center justify-center text-4xl shadow-lg shadow-cyan-500/20 mb-8">
            🤖
          </div> */}

          <h3 className="text-3xl font-bold text-white mb-4">
            AI / ML
          </h3>

          <p className="text-gray-400 leading-relaxed mb-8">
            Building intelligent systems and prediction models
            using machine learning and deep learning technologies.
          </p>

          <div className="text-cyan-300 font-medium leading-9">
            Python • TensorFlow • AI Systems • Deep Learning
          </div>
        </div>
      </div>

      {/* BACKEND */}
      <div className="group relative overflow-hidden rounded-[32px] bg-white/5 backdrop-blur-2xl p-10 border border-white/10 hover:-translate-y-3 transition-all duration-500 shadow-[0_0_50px_rgba(59,130,246,0.08)]">
        
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

        <div className="relative z-10">
          {/* <div className="w-20 h-20 rounded-3xl bg-blue-500/20 flex items-center justify-center text-4xl shadow-lg shadow-blue-500/20 mb-8">
            ⚙️
          </div> */}

          <h3 className="text-3xl font-bold text-white mb-4">
            Backend
          </h3>

          <p className="text-gray-400 leading-relaxed mb-8">
            Developing scalable backend systems, APIs,
            authentication flows, and database integrations.
          </p>

          <div className="text-blue-300 font-medium leading-9">
            Flask • Node.js • SQLite • Firebase • REST APIs
          </div>
        </div>
      </div>

      {/* AR/VR */}
      <div className="group relative overflow-hidden rounded-[32px] bg-white/5 backdrop-blur-2xl p-10 border border-white/10 hover:-translate-y-3 transition-all duration-500 shadow-[0_0_50px_rgba(236,72,153,0.08)] md:col-span-2">
        
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-transparent to-violet-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

        <div className="relative z-10">
          {/* <div className="w-20 h-20 rounded-3xl bg-pink-500/20 flex items-center justify-center text-4xl shadow-lg shadow-pink-500/20 mb-8">
            🌐
          </div> */}

          <h3 className="text-3xl font-bold text-white mb-4">
            AR / VR Experiences
          </h3>

          <p className="text-gray-400 leading-relaxed mb-8 max-w-3xl">
            Designing immersive virtual experiences with 360° navigation,
            interactive floor systems, polygon hotspot integrations,
            and modern real-estate visualization interfaces.
          </p>

          <div className="text-pink-300 font-medium leading-9">
            360° Views • Virtual Tours • Interactive UI • Immersive Web • Real Estate Experiences
          </div>
        </div>
      </div>

      {/* TOOLS */}
      <div className="group relative overflow-hidden rounded-[32px] bg-white/5 backdrop-blur-2xl p-10 border border-white/10 hover:-translate-y-3 transition-all duration-500 shadow-[0_0_50px_rgba(168,85,247,0.08)]">
        
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-transparent to-violet-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

        <div className="relative z-10">
          {/* <div className="w-20 h-20 rounded-3xl bg-indigo-500/20 flex items-center justify-center text-4xl shadow-lg shadow-indigo-500/20 mb-8">
            🚀
          </div> */}

          <h3 className="text-3xl font-bold text-white mb-4">
            Tools
          </h3>

          <p className="text-gray-400 leading-relaxed mb-8">
            Using modern developer tools and deployment platforms
            to create optimized and production-ready applications.
          </p>

          <div className="text-indigo-300 font-medium leading-9">
            GitHub • Vercel • VS Code • Vite • Deployment
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
     
{/* CONTACT SECTION */}
{/* CONTACT SECTION */}

<section id="contact" className="max-w-7xl mx-auto px-6 py-28">

  {/* TOP HEADING */}
  <div className="text-center mb-20">

    <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
      Get In{" "}
      <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
        Touch
      </span>
    </h2>

    <p className="text-gray-400 text-lg leading-relaxed max-w-3xl mx-auto">
      Ready to collaborate on exciting AI/ML projects?
      Let’s discuss how we can work together to build innovative solutions.
    </p>

  </div>

  {/* MAIN GRID */}
  <div className="grid lg:grid-cols-2 gap-12 items-stretch">

    {/* LEFT SIDE */}
    <div className="flex flex-col h-full">

      <h3 className="text-4xl font-bold text-white mb-8">
        Let's Connect
      </h3>

      <p className="text-gray-400 text-lg leading-relaxed mb-12">
        I'm always excited to discuss new opportunities,
        innovative projects, or just chat about the latest in AI
        and machine learning. Whether you have a project in mind
        or want to explore potential collaborations,
        I'd love to hear from you.
      </p>

      {/* INFO GRID */}
      <div className="grid sm:grid-cols-2 gap-6 auto-rows-fr">

        {/* EMAIL */}
        <div className="h-full bg-[#0b1228]/70 border border-white/10 backdrop-blur-xl rounded-3xl p-6 hover:border-violet-400/30 transition-all duration-300">

          <p className="text-gray-500 text-sm mb-3">
            Email
          </p>

          <h4 className="text-white font-semibold whitespace-nowrap overflow-hidden text-ellipsis text-sm">
            nandikantikarthikkumar@gmail.com
          </h4>

        </div>

        {/* PHONE */}
        <div className="h-full bg-[#0b1228]/70 border border-white/10 backdrop-blur-xl rounded-3xl p-6 hover:border-blue-400/30 transition-all duration-300">

          <p className="text-gray-500 text-sm mb-3">
            Phone
          </p>

          <h4 className="text-white font-semibold whitespace-nowrap overflow-hidden text-ellipsis text-sm">
            +91 91770 66479
          </h4>

        </div>

        {/* LINKEDIN */}
        <div className="h-full bg-[#0b1228]/70 border border-white/10 backdrop-blur-xl rounded-3xl p-6 hover:border-cyan-400/30 transition-all duration-300">

          <p className="text-gray-500 text-sm mb-3">
            LinkedIn
          </p>

          <h4 className="text-white font-semibold whitespace-nowrap overflow-hidden text-ellipsis text-sm">
            Connect with me
          </h4>

        </div>

        {/* LOCATION */}
        <div className="h-full bg-[#0b1228]/70 border border-white/10 backdrop-blur-xl rounded-3xl p-6 hover:border-pink-400/30 transition-all duration-300">

          <p className="text-gray-500 text-sm mb-3">
            Location
          </p>

          <h4 className="text-white font-semibold whitespace-nowrap overflow-hidden text-ellipsis text-sm">
            Hyderabad, Telangana, India
          </h4>

        </div>

      </div>

      {/* RESUME CARD */}
      <div className="mt-6 bg-[#0b1228]/70 border border-white/10 backdrop-blur-xl rounded-3xl p-6 flex items-center justify-between hover:border-violet-400/30 transition-all duration-300">

        <div>

          <h4 className="text-white text-xl font-semibold mb-2">
            Resume / CV
          </h4>

          <p className="text-gray-400">
            Download my complete resume to learn more about my experience.
          </p>

        </div>

        <button className="px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 hover:opacity-90 transition-all duration-300 text-white font-semibold shadow-lg shadow-violet-500/20">
          Download
        </button>

      </div>

    </div>

    {/* RIGHT SIDE
    <div className="h-full bg-[#0b1228]/70 border border-white/10 backdrop-blur-xl rounded-[32px] p-8 flex flex-col">

      <h3 className="text-4xl font-bold text-white mb-14">
        Send a Message
      </h3>

      <form className="space-y-6 flex flex-col h-full">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full bg-[#060b1a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-violet-400 transition"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full bg-[#060b1a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-violet-400 transition"
        />

        {/* <textarea
          rows="4"
          placeholder="Your Message"
          className="w-full bg-[#060b1a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-violet-400 transition resize-none"
        ></textarea> 
        <textarea
  rows="6"
  placeholder="Your Message"
  className="w-full bg-[#060b1a] border border-white/10 rounded-2xl px-5 py-4 text-white outline-none focus:border-violet-400 transition resize-none min-h-[220px]"
></textarea>

        <button
          className="px-8 py-3 rounded-2xl bg-gradient-to-r from-violet-500 to-blue-500 hover:opacity-90 transition-all duration-300 text-white font-semibold self-start shadow-lg shadow-violet-500/20"
        >
          Send Message
        </button>

      </form>

    </div> */}
{/* RIGHT SIDE */}

<div className="relative h-full rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-8 flex flex-col overflow-hidden shadow-[0_8px_32px_rgba(59,130,246,0.10)]">

  {/* BLUE GLASS GLOW */}
  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-[#0b1228]/40 to-cyan-400/5 pointer-events-none"></div>

  <h3 className="relative z-10 text-4xl font-bold text-white mb-14">
    Send a Message
  </h3>

  <form className="relative z-10 space-y-6 flex flex-col h-full">

    <input
      type="text"
      placeholder="Your Name"
      className="w-full bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-400 focus:bg-white/[0.05] transition-all duration-300"
    />

    <input
      type="email"
      placeholder="Your Email"
      className="w-full bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-400 focus:bg-white/[0.05] transition-all duration-300"
    />

    <textarea
      rows="6"
      placeholder="Your Message"
      className="w-full bg-white/[0.03] border border-white/10 backdrop-blur-md rounded-2xl px-5 py-4 text-white outline-none focus:border-blue-400 focus:bg-white/[0.05] transition-all duration-300 resize-none min-h-[220px]"
    ></textarea>

    <button
      className="px-8 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 hover:opacity-90 transition-all duration-300 text-white font-semibold self-start shadow-lg shadow-blue-500/20"
    >
      Send Message
    </button>

  </form>

</div>
  </div>

</section>

    </div>
    {/* <Works/> */}
    </>
  );
}
