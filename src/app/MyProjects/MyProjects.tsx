const projects = [
  {
    project_name: "React Ecommerce App",
    project_description: "A full-stack e-commerce web app with product listing, cart, and checkout functionality built with Vite and React",
    github: "https://github.com/mah11-dot-ui/react-ecommerce-app",
    live: "https://react-ecommerce-app-clxl.vercel.app/",
  },
  {
    project_name: "Web dev portfolio",
    project_description: "A personal portfolio website to showcase projects and skills, built with Html and CSS.",
    github: "https://github.com/mah11-dot-ui/web-dev-portfolio",
    live: "https://mah11-dot-ui.github.io/web-dev-portfolio/",
  },
  {
    project_name: "Tea house",
    project_description: "A beautifully designed tea shop website where users can explore a curated collection of premium teas, learn about their origins, and place orders online. Built with a warm and cozy UI to reflect the essence of a real tea house experience.",
    github: "https://github.com/mah11-dot-ui/tea-house-project",
    live: "https://mah11-dot-ui.github.io/tea-house-project/",
  },
  {
    project_name: "B10A1 Challenge Begins",
    project_description: "A beginner-level web development challenge project that marks the start of the Batch 10 journey. Built with HTML and CSS, focusing on foundational layout and styling skills.",
    github: "https://github.com/mah11-dot-ui/B10A1-Challenge-Begins",
    live: "https://mah11-dot-ui.github.io/B10A1-Challenge-Begins/",
  },
];

const MyProjects = () => {
  return (
    <div>
      <div className='text-center'>
        <h1 className='text-4xl font-bold'>My Projects</h1>
        <p className='text-gray-500 mt-2 max-w-xl mx-auto'>
          Here are some of the projects I've worked on — built with modern technologies and a focus on clean design and functionality.
        </p>
      </div>

      <div className='max-w-7xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 px-4'>
        {projects.map((project, index) => (
          <div key={index} className='border rounded-xl p-6 shadow-sm hover:shadow-md transition'>
            <h2 className='text-xl font-bold mb-2'>{project.project_name}</h2>
            <p className='text-gray-500 mb-4'>{project.project_description}</p>
            <div className='flex gap-4'>
              <a
                href={project.github}
                target='_blank'
                rel='noopener noreferrer'
                className='px-4 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-700 transition'
              >
                GitHub
              </a>
              <a
                href={project.live}
                target='_blank'
                rel='noopener noreferrer'
                className='px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-400 transition'
              >
                Live
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyProjects;
