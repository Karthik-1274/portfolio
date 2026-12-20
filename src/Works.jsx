function Works(){
    return(
        <>
         <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-[#070b1a] via-[#0b1020] to-[#1a1040] text-white">
    <section className="max-w-7xl mx-auto px-6 py-24">

  {/* PROJECT HEADER */}

  <div className="mb-16">

    <span className="text-blue-400 uppercase tracking-[0.3em] text-sm">
      Featured Project
    </span>

    <h1 className="text-5xl md:text-6xl font-black text-white mt-4 mb-6">
      Dog Breed Prediction
    </h1>

    <p className="text-gray-400 max-w-3xl text-lg leading-relaxed">
      AI-powered web application that identifies dog breeds from uploaded
      images using TensorFlow and Flask. Includes authentication,
      prediction history, confidence scores, and breed information.
    </p>

  </div>

  {/* MAIN SECTION */}

  <div className="grid lg:grid-cols-[60%_40%] gap-10 items-start">

    {/* LEFT SIDE */}

    <div>

      {/* MAIN IMAGE */}

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">

        <img
          src="/projects/dogbreed.png"
          alt="Dog Breed Prediction"
          className="w-full h-[500px] object-cover"
        />

      </div>

      {/* THUMBNAILS */}

      <div className="grid grid-cols-3 gap-4 mt-5">

        <img
          src="/projects/login.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/signup.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/prediction.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/prediction_history.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/allbreeds.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/result.png"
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

          <p>✓ Built Flask Backend APIs</p>

          <p>✓ Integrated TensorFlow Model</p>

          <p>✓ Created Image Upload System</p>

          <p>✓ Implemented Prediction History</p>

          <p>✓ Added User Authentication</p>

          <p>✓ Developed SQLite Database</p>

          <p>✓ Added Breed Search Feature</p>

          <p>✓ Displayed Confidence Scores</p>

        </div>

      </div>

      {/* TECH STACK */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl max-w-md">

        <h3 className="text-2xl font-bold text-white mb-6">
          Tech Stack
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "Python",
            "Flask",
            "TensorFlow",
            "SQLite",
            "HTML",
            "CSS",
            "JavaScript",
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
          href="https://github.com/Karthik-1274/Full-Stack_MiniProject"
          className="px-6 py-3 rounded-2xl border border-white/10 hover:border-blue-400 transition text-decoration-none"
        >
          GitHub
        </a>

        <a
          href="https://huggingface.co/spaces/Karthik-1274/FullStack-miniproject"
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

    {/* <p className="text-gray-400 leading-relaxed text-lg">
      The Dog Breed Prediction System is an AI-powered application
      designed to classify dog breeds from uploaded images. The
      model was trained on a dataset containing 120 dog breeds and
      integrated into a Flask-based web application. Users can
      upload images, view predictions with confidence scores,
      search breed information, and access prediction history.
    </p> */}
    <p className="text-gray-400 leading-relaxed text-lg">
  The Dog Breed Prediction System is a full-stack AI-powered web application
  developed to accurately identify dog breeds from user-uploaded images. The
  project utilizes a TensorFlow-based Convolutional Neural Network (CNN)
  trained on a dataset containing 120 dog breeds, with GPU acceleration used
  during training to improve performance and reduce training time.

  <br /><br />

  The application is built using Flask as the backend framework and SQLite
  for data management. Users can upload dog images, receive breed predictions
  with confidence scores, explore breed information, and access prediction
  history through a secure and user-friendly interface. Additional features
  such as user authentication, prediction tracking, and breed search were
  implemented to transform the project from a simple machine learning model
  into a complete real-world AI application.

  <br /><br />

  Throughout the development process, I worked on model integration, image
  preprocessing, backend API development, database design, authentication
  workflows, and frontend development. This project provided hands-on
  experience in deploying deep learning models, building scalable Flask
  applications, and integrating machine learning solutions into production-style
  web systems.
</p>

  </div>

  {/* CHALLENGES + LEARNINGS */}

  <div className="grid md:grid-cols-2 gap-8 mt-10">

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        Challenges
      </h2>

      <ul className="space-y-3 text-gray-400">

        <li>• Handling image preprocessing</li>

        <li>• Improving prediction performance</li>

        <li>• Managing model deployment</li>

        <li>• Secure image uploads</li>

        <li>• Responsive UI design</li>

      </ul>

    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        What I Learned
      </h2>

      <ul className="space-y-3 text-gray-400">

        <li>• TensorFlow model deployment</li>

        <li>• Flask API development</li>

        <li>• Authentication workflows</li>

        <li>• SQLite database design</li>

        <li>• Building end-to-end AI applications</li>

      </ul>

    </div>

  </div>

</section>
{/* wisda  */}
    <section className="max-w-7xl mx-auto px-6 py-24">

  {/* PROJECT HEADER */}

  <div className="mb-16">

    <span className="text-blue-400 uppercase tracking-[0.3em] text-sm">
  Client Project
</span>

<h1 className="text-5xl md:text-6xl font-black text-white mt-4 mb-6">
  Wisda Energy
</h1>

<p className="text-gray-400 max-w-3xl text-lg leading-relaxed">
  Full-stack energy management platform with a custom admin panel,
  content management system, user management, and responsive
  corporate website developed for real-world business operations.
</p>

  </div>

  {/* MAIN SECTION */}

  <div className="grid lg:grid-cols-[60%_40%] gap-10 items-start">

    {/* LEFT SIDE */}

    <div>

      {/* MAIN IMAGE */}

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">

        <img
          src="/projects/wisda.png"
          alt="Dog Breed Prediction"
          className="w-full h-[500px] object-cover"
        />

      </div>

      {/* THUMBNAILS */}

      <div className="grid grid-cols-3 gap-4 mt-5">

        <img
          src="/projects/wisda-services.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/projects.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/contact.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/wisda-faq.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/wisda-career.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/wisda-inst.png"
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

  <p>✓ Developed Complete Admin Panel</p>

  <p>✓ Created Dynamic Content Management</p>

  <p>✓ Managed Users & Permissions</p>

  <p>✓ Built Responsive Corporate Website</p>

  <p>✓ Developed Database Structure</p>

  <p>✓ Implemented Contact & Lead Forms</p>

  <p>✓ Created Blog & News Management</p>

  <p>✓ Optimized Website Performance</p>

</div>

      </div>

      {/* TECH STACK */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl max-w-md">

        <h3 className="text-2xl font-bold text-white mb-6">
          Tech Stack
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
  "PHP",
  "CodeIgniter",
  "MySQL",
  "JavaScript",
  "jQuery",
  "Bootstrap",
  "HTML",
  "CSS"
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
          href="https://github.com/Karthik-1274/Wisda-Energy"
          className="px-6 py-3 rounded-2xl border border-white/10 hover:border-blue-400 transition text-decoration-none"
        >
          GitHub
        </a>

        <a
          href="https://wisda.in/"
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

Wisda Energy is a full-stack web platform developed for managing
corporate operations, content publishing, and customer engagement.
The project includes both a public-facing responsive website and
a powerful administration panel that enables efficient management
of website content and business information.

<br /><br />

The admin panel was designed to simplify content updates without
requiring technical knowledge. Administrators can manage pages,
blogs, projects, forms, and various website sections through a
centralized dashboard. Dynamic content management was implemented
to ensure scalability and ease of maintenance.

<br /><br />

During development, I worked extensively on backend development,
database design, user management, frontend implementation,
responsive layouts, and deployment-related tasks. The project
provided valuable experience in building real-world business
applications that serve both administrators and end users.

</p>

  </div>

  {/* CHALLENGES + LEARNINGS */}

  <div className="grid md:grid-cols-2 gap-8 mt-10">

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        Challenges
      </h2>

      <ul className="space-y-3 text-gray-400">

  <li>• Designing scalable admin architecture</li>

  <li>• Managing dynamic website content</li>

  <li>• Database optimization</li>

  <li>• Building responsive layouts</li>

  <li>• Handling production deployment issues</li>

</ul>

    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        What I Learned
      </h2>

      <ul className="space-y-3 text-gray-400">

  <li>• Large-scale admin panel development</li>

  <li>• Content management workflows</li>

  <li>• Database structuring techniques</li>

  <li>• Production-ready web development</li>

  <li>• Client project management</li>

</ul>

    </div>

  </div>

</section>
{/* ssbuilders  */}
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
{/* ssvdevents  */}

<section className="max-w-7xl mx-auto px-6 py-24">

  {/* PROJECT HEADER */}

  <div className="mb-16">

    <span className="text-blue-400 uppercase tracking-[0.3em] text-sm">
      Personal Project
    </span>

    <h1 className="text-5xl md:text-6xl font-black text-white mt-4 mb-6">
      Shree Siddhi Vinayaka Flower Decorations
    </h1>

    <p className="text-gray-400 max-w-3xl text-lg leading-relaxed">
      A responsive image management and viewing platform designed to
  organize and display large collections of images across desktop
  and mobile devices through category-based navigation and an
  optimized user experience.
    </p>

  </div>

  {/* MAIN SECTION */}

  <div className="grid lg:grid-cols-[60%_40%] gap-10 items-start">

    {/* LEFT SIDE */}

    <div>

      {/* MAIN IMAGE */}

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">

        <img
          src="/projects/ssvd.png"
          alt="Dog Breed Prediction"
          className="w-full h-[500px] object-cover"
        />

      </div>

      {/* THUMBNAILS */}

      <div className="grid grid-cols-3 gap-4 mt-5">

        <img
          src="/projects/ssvd-about.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/ssvd-services.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/mandaps.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/mandap-view.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/receptions.png"
          className="rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/reception-view.png"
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

  <p>✓ Developed Responsive Image Gallery</p>

  <p>✓ Created Folder-Based Organization</p>

  <p>✓ Built Category Navigation System</p>

  <p>✓ Optimized Mobile & Desktop Experience</p>

  <p>✓ Implemented Dynamic Image Display</p>

  <p>✓ Designed User-Friendly Interface</p>

  <p>✓ Managed Large Image Collections</p>

  <p>✓ Enhanced Browsing Performance</p>

</div>

      </div>

      {/* TECH STACK */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl max-w-md">

        <h3 className="text-2xl font-bold text-white mb-6">
          Tech Stack
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
  "HTML5",
  "CSS3",
  "FLASK",
  "JavaScript",
  "Bootstrap",
  "Responsive Design",
  "UI/UX"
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
          href="https://github.com/Karthik-1274/image-viewer-frontend"
          className="px-6 py-3 rounded-2xl border border-white/10 hover:border-blue-400 transition text-decoration-none"
        >
          GitHub
        </a>

        <a
          href="https://shreesiddhivinayakaflowerdecorations.netlify.app"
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

The Image Gallery Platform is a responsive web application developed
to organize and display large collections of images in a structured
and user-friendly manner. The project was designed to provide a
simple viewing experience across desktop and mobile devices without
requiring users to create accounts or perform additional setup.

<br /><br />

Images are organized into categories and folders, allowing users to
browse content efficiently. The interface focuses on simplicity,
fast navigation, and accessibility while supporting a large number
of images within a single platform.

<br /><br />

During development, I worked on responsive layouts, image rendering,
navigation design, performance optimization, and user experience
improvements. The project provided practical experience in building
real-world web applications that must remain usable across different
screen sizes and devices.

</p>

  </div>

  {/* CHALLENGES + LEARNINGS */}

  <div className="grid md:grid-cols-3 gap-8 mt-10">

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        Challenges
      </h2>

      <ul className="space-y-3 text-gray-400">

  <li>• Managing large image collections</li>

  <li>• Maintaining performance with many images</li>

  <li>• Designing intuitive navigation</li>

  <li>• Creating responsive layouts</li>

  <li>• Supporting different screen sizes</li>

</ul>

    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        What I Learned
      </h2>

      <ul className="space-y-3 text-gray-400">

  <li>• Responsive web design techniques</li>

  <li>• Image optimization strategies</li>

  <li>• User experience design principles</li>

  <li>• Dynamic content organization</li>

  <li>• Building scalable gallery interfaces</li>

</ul>

    </div>
    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
    <h2 className="text-2xl font-bold text-white mb-5">
      Key Features
    </h2>

    <ul className="space-y-3 text-gray-400">

  <li>• Responsive Design</li>

  <li>• Folder-Based Navigation</li>

  <li>• Category Organization</li>

  <li>• Mobile & Desktop Support</li>

  <li>• Fast Image Browsing</li>

  <li>• Large Collection Management</li>

</ul>
  </div>
  </div>

</section>
</div>
        </>
    )
}
export default Works;