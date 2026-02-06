import React from 'react';

const projects = [
    {
        title: 'RoadCode',
        summary: 'Online Coding Platform',
        description: [
            'Built a full-stack coding platform using React, Redux, Node.js, Express, and MongoDB.',
            'Designed a responsive and accessible UI with TailwindCSS and React Hook Form.',
            'Optimized backend performance with Redis caching, reducing latency by 40%.',
            'Integrated an AI-powered coding assistant with video explanations.'
        ],
        techStack: ['React', 'Redux', 'Node.js', 'MongoDB', 'Redis', 'TailwindCSS'],
        image: './assets/roadCodeImg.jpg', 
        repoLink: 'https://github.com/AkhilK004/RoadCode.git',
        liveLink: 'https://road-code-tau.vercel.app/'
    },
    {
        title: 'CareerNest',
        summary: 'Job Hunting Portal',
        description: [
            'Developed a full-stack job portal with real-time job posting workflows.',
            'Implemented JWT-based authentication and role-based access control.',
            'Built a responsive React interface with reusable components.',
            'Designed scalable RESTful APIs achieving sub-300ms response times.'
        ],
        techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'REST APIs'],
        image: './assets/careerNest.jpg',
        repoLink: 'https://github.com/AkhilK004/CareerNest---Job-hunt-website.git',
        liveLink: 'https://career-nest-job-hunt-website.vercel.app/'
    },
    {
        title: 'PixScript',
        summary: 'Text-to-Image Generator',
        description: [
            'Engineered a full-stack application to generate images from natural language prompts.',
            'Designed an adaptive UI providing real-time feedback and progress indicators.',
            'Developed modular APIs allowing 100+ concurrent requests.',
            'Automated deployment pipelines for reliable scaling.'
        ],
        techStack: ['React', 'Node.js', 'Express', 'AI APIs', 'REST APIs'],
        image: './assets/pixThumbnail.jpg',
        repoLink: 'https://github.com/AkhilK004/PixScript.git',
        liveLink: 'https://pixrai.vercel.app/'
    },
    {
        title: 'PixelWarzone',
        summary: '2D Shooter Game',
        description: [
            'Developed a fast-paced 2D shooter game using Python and Pygame.',
            'Implemented enemy AI behavior, scoring logic, and difficulty scaling.',
            'Designed modular game components for maintainability.',
            'Optimized rendering loops for consistent frame rates.'
        ],
        techStack: ['Python', 'Pygame'],
        image: './assets/work-4.png',
        repoLink: 'https://github.com/AkhilK004/PixeLWarzone.git',
        liveLink: '#'
    },
    {
        title: 'Dinneze',
        summary: 'Food Delivery Application',
        description: [
            'Built a food delivery web application with user authentication.',
            'Designed intuitive UI flows for customers and vendors.',
            'Implemented secure backend APIs for orders and user sessions.',
            'Focused on scalability and clean data flow.'
        ],
        techStack: ['React', 'Node.js', 'Database', 'REST APIs'],
        image: './assets/work-1.png',
        repoLink: 'https://github.com/AkhilK004/Dinezze.git',
        liveLink: '#'
    },
    {
        title: 'Bus Routing App',
        summary: 'Frontend Route Visualizer',
        description: [
            'Developed a frontend application for visualizing bus routes.',
            'Implemented clean UI components for route selection.',
            'Focused on usability for real-time transit planning.',
            'Designed responsive layouts for mobile and desktop.'
        ],
        techStack: ['HTML', 'CSS', 'JavaScript', 'Frontend Framework'],
        image: './assets/work-2.png',
        repoLink: '#',
        liveLink: '#'
    },
    {
        title: 'Mortgage Calculator',
        summary: 'Financial Tool',
        description: [
            'Built a web-based mortgage calculator for monthly EMI computation.',
            'Implemented real-time calculations with instant UI updates.',
            'Designed a clean, user-friendly interface for financial clarity.',
            'Ensured accurate computation and input validation.'
        ],
        techStack: ['JavaScript', 'HTML', 'CSS'],
        image: './assets/work-3.png',
        repoLink: 'https://github.com/AkhilK004/Mortrage-Calculator.git',
        liveLink: '#'
    }
];

export default function Work() {
    return (
        <div id="work" className="w-full px-[5%] py-16 scroll-mt-20">
            <h4 className="text-center mb-2 text-lg font-Ovo text-gray-600 dark:text-gray-400">My Portfolio</h4>
            <h2 className="text-center text-5xl font-Ovo mb-12 dark:text-white">my latest projects</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {projects.map((project, index) => (
                    <div key={index} className="bg-white dark:bg-darkHover rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-white/10 flex flex-col h-full group">
                        
                        {/* Image Section - Placeholder for now used existing assets cyclically */}
                        <div className="h-48 overflow-hidden relative">
                            <div 
                                className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                                style={{ backgroundImage: `url(${project.image})` }}
                            ></div>
                        </div>

                        {/* Content Section */}
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="text-xl font-bold font-Outfit text-gray-900 dark:text-white mb-1">{project.title}</h3>
                                    <p className="text-sm font-semibold text-gray-500 dark:text-gray-300 uppercase tracking-wider">{project.summary}</p>
                                </div>
                            </div>
                            
                            <ul className="mt-4 mb-6 space-y-2 flex-1">
                                {project.description.map((point, idx) => (
                                    <li key={idx} className="text-sm text-gray-600 dark:text-gray-300 flex items-start">
                                        <span className="mr-2 text-lime-500 mt-1.5 text-[0.6rem]">●</span>
                                        {point}
                                    </li>
                                ))}
                            </ul>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.techStack.map((tech, idx) => (
                                    <span key={idx} className="px-3 py-1 bg-gray-100 dark:bg-white/5 text-xs font-medium text-gray-700 dark:text-gray-300 rounded-full border border-gray-200 dark:border-white/10">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-4 mt-auto pt-4 border-t border-gray-100 dark:border-white/10">
                                <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2 rounded-lg border border-gray-300 dark:border-white/20 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/5 transition font-medium text-sm">
                                    Repo
                                </a>
                                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="flex-1 text-center py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 transition font-medium text-sm flex items-center justify-center gap-2">
                                    Live Demo
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <a href="#" className="w-max flex items-center justify-center gap-2 text-gray-700 border border-gray-300 dark:border-white/25 hover:bg-slate-100/70 dark:hover:bg-darkHover rounded-full py-3 px-8 mx-auto mt-20 duration-300 dark:text-white font-medium">
                Show more
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
            </a>

        </div>
    )
}