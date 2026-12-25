
function Works(){
    return(
        <>
         <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-[#070b1a] via-[#0b1020] to-[#1a1040] text-white">
    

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


{/* BLACKNBOLD MEDIA */}

<section className="max-w-7xl mx-auto px-6 py-24">

  {/* PROJECT HEADER */}

  <div className="mb-16">

    <span className="text-blue-400 uppercase tracking-[0.3em] text-sm">
      Client Project
    </span>

    <h1 className="text-5xl md:text-6xl font-black text-white mt-4 mb-6">
      Black & Bold Media
    </h1>

    <p className="text-gray-400 max-w-3xl text-lg leading-relaxed">
      An animation-rich digital agency website developed from
      Figma designs, featuring interactive homepage sections,
      creative visual effects, dynamic case study pages,
      team showcases, and integrated enquiry forms.
    </p>

  </div>

  {/* MAIN SECTION */}

  <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-10 items-start">

    {/* LEFT SIDE */}

    <div className="min-w-0">

      {/* MAIN IMAGE */}

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">

        <img
          src="/projects/bnb-home.png"
          alt="Black and Bold Media Website"
          className="w-full h-[500px] object-cover"
        />

      </div>

      {/* THUMBNAILS */}

      <div className="grid grid-cols-3 gap-4 mt-5">

        <img
          src="/projects/bnb-robo.png"
          alt="Homepage"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/bnb-case-study.png"
          alt="Animated Homepage Section"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/bnb-case-process.png"
          alt="Our Team Page"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/bnb-innovation.png"
          alt="Case Studies Page"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/bnb-case-form.png"
          alt="Individual Case Study Page"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/bnb-contact-page.png"
          alt="Contact Page"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

      </div>

    </div>

    {/* RIGHT SIDE */}

    <div className="space-y-8 min-w-0">

      {/* WHAT I BUILT */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

        <h3 className="text-2xl font-bold text-white mb-6">
          What I Built
        </h3>

        <div className="space-y-4 text-gray-300">

          <p>✓ Converted Figma Designs into Functional Web Pages</p>

          <p>✓ Developed Animated Homepage Sections</p>

          <p>✓ Implemented Interactive Particle Animations</p>

          <p>✓ Developed Our Team Page</p>

          <p>✓ Built Case Studies Listing Page</p>

          <p>✓ Developed Individual Case Study Pages</p>

          <p>✓ Created Contact Page</p>

          <p>✓ Integrated Contact Enquiry Forms</p>

          <p>✓ Implemented Forms in Case Study Pages</p>

          <p>✓ Worked on Responsive UI and Interactions</p>

        </div>

      </div>

      {/* TECH STACK */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

        <h3 className="text-2xl font-bold text-white mb-6">
          Tech Stack
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "PHP",
            "HTML5",
            "CSS3",
            "JavaScript",
            "Responsive Design",
            "Figma",
            "CSS Animations",
            "Particle Effects",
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

      <div className="flex flex-wrap gap-4">

        {/* <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-2xl border border-white/10 hover:border-blue-400 transition text-decoration-none"
        >
          GitHub
        </a> */}

        <a
          href="https://www.blacknbold.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-decoration-none"
        >
          Live Demo
        </a>

      </div>

    </div>

  </div>

  {/* PROJECT OVERVIEW */}

  <div className="mt-20 bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">

    <h2 className="text-3xl font-bold text-white mb-6">
      Project Overview
    </h2>

    <p className="text-gray-400 leading-relaxed text-lg">

      Black & Bold Media is a digital agency website developed
      by translating the provided Figma designs into a functional
      and interactive web experience. The primary objective was
      to bring the visual design to life through engaging
      animations, smooth interactions, and carefully structured
      website sections.

      <br /><br />

      My contributions covered several major areas of the website,
      including the Homepage, Our Team page, Case Studies listing
      page, individual Case Study pages, and Contact page.
      I worked on implementing the layouts, visual interactions,
      and animations across these pages while maintaining
      consistency with the original design.

      <br /><br />

      One of the most interesting aspects of this project was
      working with animations, particularly particle-based
      visual effects. I gained practical experience implementing
      animation-driven interfaces and creating engaging visual
      experiences beyond conventional static website layouts.

      <br /><br />

      I also integrated enquiry forms into the Contact page
      and individual Case Study pages, allowing visitors to
      submit their details and enquiries directly through
      the website.

      <br /><br />

      This project strengthened my experience in converting
      design prototypes into functional websites, implementing
      interactive frontend elements, working with animations,
      and developing multi-page web experiences for a real-world
      digital agency.

    </p>

  </div>

  {/* CHALLENGES + LEARNINGS + KEY FEATURES */}

  <div className="grid md:grid-cols-3 gap-8 mt-10">

    {/* CHALLENGES */}

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        Challenges
      </h2>

      <ul className="space-y-3 text-gray-400">

        <li>• Translating Figma designs into functional layouts</li>

        <li>• Implementing complex animation effects</li>

        <li>• Creating smooth particle animations</li>

        <li>• Maintaining consistency across multiple pages</li>

        <li>• Balancing visual effects with performance</li>

        <li>• Building responsive interactive sections</li>

      </ul>

    </div>

    {/* WHAT I LEARNED */}

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        What I Learned
      </h2>

      <ul className="space-y-3 text-gray-400">

        <li>• Figma-to-code development workflow</li>

        <li>• Advanced CSS animation techniques</li>

        <li>• JavaScript-based interactive animations</li>

        <li>• Particle animation implementation</li>

        <li>• Multi-page website development</li>

        <li>• Building engaging user experiences</li>

      </ul>

    </div>

    {/* KEY FEATURES */}

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        Key Features
      </h2>

      <ul className="space-y-3 text-gray-400">

        <li>• Animation-Rich Homepage</li>

        <li>• Interactive Particle Effects</li>

        <li>• Our Team Showcase</li>

        <li>• Dynamic Case Studies</li>

        <li>• Individual Case Study Pages</li>

        <li>• Integrated Enquiry Forms</li>

        <li>• Responsive Website Experience</li>

      </ul>

    </div>

  </div>

</section>


{/* ZENWAY SPACES */}

<section className="max-w-7xl mx-auto px-6 py-24">

  {/* PROJECT HEADER */}

  <div className="mb-16">

    <span className="text-blue-400 uppercase tracking-[0.3em] text-sm">
      Client Project
    </span>

    <h1 className="text-5xl md:text-6xl font-black text-white mt-4 mb-6">
      Zenway Spaces
    </h1>

    <p className="text-gray-400 max-w-3xl text-lg leading-relaxed">
      A responsive interior design portfolio website developed to
      showcase completed interior projects and modular design
      solutions. Includes a custom project management panel,
      dynamic project management, and a CAPTCHA-protected contact
      system with backend lead management.
    </p>

  </div>

  {/* MAIN SECTION */}

  <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-10 items-start">

    {/* LEFT SIDE */}

    <div className="min-w-0">

      {/* MAIN IMAGE */}

      <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl">

        <img
          src="/projects/zenway-home.png"
          alt="Zenway Spaces Website"
          className="w-full h-[500px] object-cover"
        />

      </div>

      {/* THUMBNAILS */}

      <div className="grid grid-cols-3 gap-4 mt-5">

        <img
          src="/projects/zenway.png"
          alt="Zenway Projects Page"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/zenway-contact.png"
          alt="Zenway Modular Page"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/zenway-projects.png"
          alt="Zenway Contact Form"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/zenway-inner.png"
          alt="Zenway Project Management Panel"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        <img
          src="/projects/zenway-display.png"
          alt="Zenway Add Project Interface"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        />

        {/* <img
          src="/projects/zenway-leads.png"
          alt="Zenway Lead Management"
          className="w-full h-36 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-blue-400 transition"
        /> */}

      </div>

    </div>

    {/* RIGHT SIDE */}

    <div className="space-y-8 min-w-0">

      {/* WHAT I BUILT */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

        <h3 className="text-2xl font-bold text-white mb-6">
          What I Built
        </h3>

        <div className="space-y-4 text-gray-300">

          <p>✓ Developed Responsive Website</p>

          <p>✓ Built Projects Showcase Page</p>

          <p>✓ Developed Modular Page</p>

          <p>✓ Created Project Management Panel</p>

          <p>✓ Implemented Add & Delete Project Operations</p>

          <p>✓ Integrated CAPTCHA Verification</p>

          <p>✓ Developed Contact Form Backend</p>

          <p>✓ Integrated SQL Lead Storage</p>

          <p>✓ Implemented Spreadsheet Lead Storage</p>

        </div>

      </div>

      {/* TECH STACK */}

      <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

        <h3 className="text-2xl font-bold text-white mb-6">
          Tech Stack
        </h3>

        <div className="flex flex-wrap gap-3">

          {[
            "PHP",
            "CodeIgniter",
            "Bootstrap",
            "HTML5",
            "CSS3",
            "JavaScript",
            "SQL",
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

      <div className="flex flex-wrap gap-4">

        {/* <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-2xl border border-white/10 hover:border-blue-400 transition text-decoration-none"
        >
          GitHub
        </a> */}

        <a
          href="https://www.zenwayspaces.com"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-decoration-none"
        >
          Live Demo
        </a>

      </div>

    </div>

  </div>

  {/* PROJECT OVERVIEW */}

  <div className="mt-20 bg-white/5 border border-white/10 rounded-3xl p-10 backdrop-blur-xl">

    <h2 className="text-3xl font-bold text-white mb-6">
      Project Overview
    </h2>

    <p className="text-gray-400 leading-relaxed text-lg">

      Zenway Spaces is a client project developed as a single-page
      website to showcase interior design works and modular
      solutions. The website was built using PHP and Bootstrap,
      focusing on presenting interior projects through a clean,
      responsive, and user-friendly interface.

      <br /><br />

      My primary contributions included developing the Projects
      and Modular sections, along with implementing the contact
      form functionality. To make project updates easier, I also
      developed a dedicated Project Management Panel using
      CodeIgniter. This panel allows administrators to add,
      delete, and manage projects displayed on the website
      without manually modifying the frontend code.

      <br /><br />

      I also implemented CAPTCHA verification in the contact
      form to help prevent automated submissions. On the backend,
      I developed the form-processing workflow to capture
      customer enquiries and store lead information in both
      an SQL database and a spreadsheet.

      <br /><br />

      This project provided practical experience in PHP backend
      development, CodeIgniter application development, database
      operations, administrative functionality, and implementing
      real-world lead management workflows.

    </p>

  </div>

  {/* CHALLENGES + LEARNINGS + KEY FEATURES */}

  <div className="grid md:grid-cols-3 gap-8 mt-10">

    {/* CHALLENGES */}

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        Challenges
      </h2>

      <ul className="space-y-3 text-gray-400">

        <li>• Managing dynamic project content</li>

        <li>• Developing project management functionality</li>

        <li>• Implementing secure form submissions</li>

        <li>• Integrating multiple lead storage destinations</li>

        <li>• Maintaining responsive layouts</li>

      </ul>

    </div>

    {/* WHAT I LEARNED */}

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        What I Learned
      </h2>

      <ul className="space-y-3 text-gray-400">

        <li>• CodeIgniter application development</li>

        <li>• PHP backend development</li>

        <li>• SQL database operations</li>

        <li>• CRUD operations and content management</li>

        <li>• Backend form processing and lead management</li>

        <li>• CAPTCHA integration</li>

      </ul>

    </div>

    {/* KEY FEATURES */}

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white mb-5">
        Key Features
      </h2>

      <ul className="space-y-3 text-gray-400">

        <li>• Interior Project Showcase</li>

        <li>• Modular Design Showcase</li>

        <li>• Admin Project Management Panel</li>

        <li>• Add & Delete Projects</li>

        <li>• CAPTCHA-Protected Contact Form</li>

        <li>• SQL & Spreadsheet Lead Storage</li>

        <li>• Responsive Website Design</li>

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

        {/* <a
          href="https://github.com/Karthik-1274/Wisda-Energy"
          className="px-6 py-3 rounded-2xl border border-white/10 hover:border-blue-400 transition text-decoration-none"
        >
          GitHub
        </a> */}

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

</div>
        </>
    )
}
export default Works;