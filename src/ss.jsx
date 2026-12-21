<section className="max-w-7xl mx-auto px-6 py-24">

  {/* PROJECT HEADER */}

  <div className="mb-16">

    <span className="text-blue-400 uppercase tracking-[0.3em] text-sm">
  Client Project
</span>

<h1 className="text-5xl md:text-6xl font-black text-white mt-4 mb-6">
  SS Builders AR/VR
</h1>

<p className="text-gray-400 max-w-3xl text-lg leading-relaxed">
  Immersive 360° virtual tour platform developed for a real-estate
  project, allowing users to explore properties remotely through
  interactive hotspots, floor navigation, and panoramic experiences.
</p>

  </div>

  {/* MAIN SECTION */}

  <div className="grid lg:grid-cols-[60%_40%] gap-10 items-start">

    {/* LEFT SIDE */}

    <div>

      {/* MAIN IMAGE */}

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">

        <img
          src="/projects/ssbuilders.png"
          alt="Dog Breed Prediction"
          className="w-full h-[500px] object-cover"
        />

      </div>

      {/* THUMBNAILS */}

      <div className="grid grid-cols-3 gap-4 mt-5">

        <img
          src="/projects/block.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/flats.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/room.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/hall.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/kitchen.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/bedroom.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

      </div>

    </div>

    {/* RIGHT SIDE */}

    <div className="space-y-8">

      {/* WHAT I DID */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl max-w-md">

        <h3 className="text-2xl font-bold text-white mb-6">
          What I Built
        </h3>

        <div className="space-y-4 text-gray-300">

  <p>✓ Developed 360° Virtual Tour Experience</p>

  <p>✓ Created Interactive Hotspots</p>

  <p>✓ Implemented Floor Navigation System</p>

  <p>✓ Integrated Property Information Panels</p>

  <p>✓ Optimized Panorama Loading Performance</p>

  <p>✓ Developed Responsive User Interface</p>

  <p>✓ Managed Multimedia Assets</p>

  <p>✓ Enhanced User Experience & Accessibility</p>

</div>

      </div>

      {/* TECH STACK */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl max-w-md">

        <h3 className="text-2xl font-bold text-white mb-6">
          Tech Stack
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
  "HTML",
  "CSS",
  "JavaScript",
  "Three.js",
  "Pannellum",
  "Bootstrap",
  "PHP",
  "MySQL"
].map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300"
            >
              {tech}
            </span>
          ))}

        </div>

      </div>

      {/* LINKS */}

      <div className="flex gap-4">

        <a
          href="https://github.com/Karthik-1274/ssbuild"
          className="px-6 py-3 rounded-2xl border border-white/10 hover:border-blue-400 transition text-decoration-none"
        >
          GitHub
        </a>

        <a
          href="https://ssb.free.je/"
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-decoration-none"
        >
          Live Demo
        </a>

      </div>

    </div>

  </div>

  {/* OVERVIEW */}

  <div className="mt-20 bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">

    <h2 className="text-3xl font-bold text-white mb-6">
      Project Overview
    </h2>

   
   <p className="text-gray-400 leading-relaxed text-lg">

SS Builders AR/VR is an immersive virtual property visualization
platform developed to help customers explore real-estate projects
without physically visiting the location. The system provides a
360-degree panoramic experience that enables users to navigate
through different areas of the property using interactive controls
and information hotspots.

<br /><br />

The platform was designed to improve customer engagement by offering
a realistic walkthrough experience. Users can explore rooms, view
property highlights, switch between locations, and access detailed
information directly within the virtual environment.

<br /><br />

During development, I worked on panorama integration, hotspot
creation, user navigation flows, responsive design, multimedia
optimization, and overall user experience improvements. Special
attention was given to performance optimization to ensure smooth
loading and seamless navigation across desktop and mobile devices.

</p>

  </div>

  {/* CHALLENGES + LEARNINGS */}

  <div className="grid md:grid-cols-3 gap-8 mt-10">

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        Challenges
      </h2>

      <ul className="space-y-3 text-gray-400">

  <li>• Managing high-resolution panorama images</li>

  <li>• Optimizing page load performance</li>

  <li>• Designing intuitive navigation flows</li>

  <li>• Creating responsive AR/VR experiences</li>

  <li>• Cross-browser compatibility testing</li>

</ul>

    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        What I Learned
      </h2>

      <ul className="space-y-3 text-gray-400">

  <li>• 360° panorama integration techniques</li>

  <li>• Virtual tour user experience design</li>

  <li>• Performance optimization strategies</li>

  <li>• Interactive hotspot implementation</li>

  <li>• Real-world client project execution</li>

</ul>

    </div>
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
    <h2 className="text-2xl font-bold text-white mb-5">
      Key Features
    </h2>

    <ul className="space-y-3 text-gray-400">
      <li>• 360° Property Exploration</li>
      <li>• Interactive Hotspots</li>
      <li>• Floor-wise Navigation</li>
      {/* <li>• Mobile Friendly</li> */}
      <li>• Real Estate Visualization</li>
      <li>• Quick Property Information Access</li>
    </ul>
  </div>

  </div>

</section>