import React from 'react';
import { Github, ExternalLink, FolderGit2 } from 'lucide-react';



const Projects = () => {
 
  const projects = [
    {
      id: 1,
      title: "MyChanjo App",
      category: "Full Stack (MERN)",
      description: "A digital vaccination tracking system for parents in Kenya. Allows users to register children, schedule appointments, and receive SMS reminders.",
      techStack: ["React", "Node.js", "MongoDB", "Express", "REST API"],
      links: {
        github: "https://github.com/WanjiruMaina15/MyChanjo-APP.",
        live:   "https://my-chanjo-app.vercel.app"
      },
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000" // Placeholder image
    },
    {
      id: 2,
      title: "MERN Blog Platform",
      category: "CMS / Content",
      description: "Current_project ;A fully functional blogging platform featuring user authentication (JWT), rich text editing, and image uploads. Includes an admin dashboard.",
      techStack: ["React", "Node.js", "MongoDB", "Express", ],
      links: {
        github: "https://github.com/PLP-MERN-Stack-Development/mern-stack-integration-WanjiruMaina15",
      
      },
      image: "https://images.unsplash.com/photo-1499750310159-52f0f83ad497?auto=format&fit=crop&q=80&w=1000"
    },
    {
      id: 3,
      title: "Task Manager API",
      category: "Backend API",
      description: "A robust REST API for task management. Features filtering, pagination, and sorting. Built with strict MVC architecture.",
      techStack: ["Node.js", "Express", "Mongoose", ],
      links: {
        github: "https://github.com/YOUR_USERNAME/task-manager",
        live: "#"
        
      },
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000"
    }
  ];

  return (
    <div id="projects" className="min-h-screen bg-black text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-green-500 font-medium tracking-widest text-sm uppercase mb-3">
            My Work
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold">
            Featured <span className="text-green-500">Projects</span>
          </h3>
          <div className="w-20 h-1 bg-green-600 mx-auto mt-4 rounded-full"></div>
        </div>

      
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-green-500 transition-all duration-300 hover:shadow-[0_0_20px_rgba(22,163,74,0.15)] flex flex-col"
            >
              
              <div className="relative h-48 overflow-hidden">
                
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-10">
                  <a 
                    href={project.links.github} 
                    target="_blank" 
                    rel="noreferrer"
                    className="p-2 bg-white text-black rounded-full hover:bg-green-500 transition-colors"
                    title="View Code"
                  >
                    <Github size={20} />
                  </a>
                  {project.links.live !== "#" && (
                    <a 
                      href={project.links.live} 
                      target="_blank" 
                      rel="noreferrer"
                      className="p-2 bg-white text-black rounded-full hover:bg-green-500 transition-colors"
                      title="View Live App"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
                
                {/* Image */}
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="mb-4">
                  <span className="text-xs font-bold text-green-500 uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h4 className="text-xl font-bold text-white mt-2 group-hover:text-green-400 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Tags */}
                <div className="mt-auto pt-4 border-t border-gray-800 flex flex-wrap gap-2">
                  {project.techStack.map((tech, index) => (
                    <span 
                      key={index} 
                      className="text-xs font-medium px-2 py-1 bg-gray-800 text-gray-300 rounded border border-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-16">
          <a 
            href="https://github.com/WanjiruMaina15" 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-gray-700 text-gray-300 px-6 py-3 rounded-full hover:border-green-500 hover:text-green-500 transition-all"
          >
            <FolderGit2 size={20} />
            View More on GitHub
          </a>
        </div>

      </div>
    </div>
  );
};

export default Projects;