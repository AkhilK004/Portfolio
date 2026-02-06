export default function About() {
    const data = [
        {
            name: 'Languages',
            icon1: './assets/code-icon.png',
            icon2: './assets/code-icon-dark.png',
            description: 'C, C++, Python, HTML, CSS, JavaScript, LaTeX',
        },
        {
            name: 'Frameworks',
            icon1: './assets/edu-icon.png',
            icon2: './assets/edu-icon-dark.png',
            description: 'React.js, Next.js, Node.js, Express.js, Tailwind CSS',
        },
        {
            name: 'Databases & Tech',
            icon1: './assets/project-icon.png',
            icon2: './assets/project-icon-dark.png',
            description: 'MongoDB, SQL, Linux, Git/GitHub',
        },
        {
            name: 'Developer Tools',
            icon1: './assets/project-icon.png',
            icon2: './assets/project-icon-dark.png',
            description: 'VS Code, Android Studio, Visual Studio, Anaconda, PyCharm',
        },
        {
            name: 'Soft Skills',
            icon1: './assets/edu-icon.png',
            icon2: './assets/edu-icon-dark.png',
            description: 'Communication, Team Collaboration, Leadership, Management',
        },
    ];
    return (
        <div id="about" className="w-full px-[12%] py-10 scroll-mt-20">
            <h4 className="text-center mb-2 text-lg font-Ovo">Introduction</h4>
            <h2 className="text-center text-5xl font-Ovo">About me</h2>

            <div className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
                <div className="max-w-max mx-auto relative">
                    <img
                        src="./assets/Akhil.jpeg"
                        alt="Akhil Kumar"
                        className="w-64 sm:w-80 rounded-3xl max-w-none object-cover shadow-lg"
                    />

                    <div className="bg-white w-1/2 aspect-square absolute right-0 bottom-0 rounded-full translate-x-1/4 translate-y-1/3 shadow-[0_4px_55px_rgba(149,0,162,0.15)] flex items-center justify-center">
                        <img src="./assets/circular-text.png" alt="" className="w-full animate-spin_slow" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl">👨‍💻</div>
                    </div>
                </div>
                <div className="flex-1">
                    <p className="mb-6 max-w-2xl font-Ovo">
                        Full-stack developer pursuing B.Tech at Atal Bihari Vajpayee Indian Institute of Information Technology and Management Gwalior
                        (ABV-IIITM Gwalior), with a strong foundation in data structures, algorithms, and modern web technologies. Passionate about
                        building scalable products, solving challenging problems, and continuously improving system performance.
                    </p>
                    <p className="mb-6 max-w-2xl font-Ovo">
                        <span className="font-semibold">Location:</span> ABV-IIITM Gwalior, India<br />
                        <span className="font-semibold">Degree:</span> B.Tech, Atal Bihari Vajpayee Indian Institute of Information Technology and Management Gwalior<br />
                        <span className="font-semibold">Graduation:</span> Expected 2027<br />
                        <span className="font-semibold">CGPA:</span> 7.94 / 10
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
                        {data.map((data) => (
                            <li key={data.name} className="border border-gray-300 dark:border-white/30 rounded-xl p-6 cursor-pointer hover:bg-lightHover hover:-translate-y-1 duration-500 hover:shadow-black dark:hover:shadow-white/80 dark:hover:bg-darkHover/50">
                                <img src={data.icon1} alt="" className="w-7 mt-3 dark:hidden" />
                                <img src={data.icon2} alt="" className="w-7 mt-3 hidden dark:block" />
                                <h3 className="my-4 font-semibold text-gray-700 dark:text-white">{data.name}</h3>
                                <p className="text-gray-600 text-sm dark:text-white/80">{data.description}</p>
                            </li>
                        ))}
                    </ul>
                    <h4 className="my-6 text-gray-700 font-Ovo dark:text-white/80">Experience & Responsibilities</h4>
                    <div className="max-w-2xl text-sm text-gray-700 dark:text-white/80 space-y-1">
                        <p className="font-semibold">Placement Representative – IIITM Gwalior (2024–2025)</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>Coordinated placement activities for the B.Tech batch.</li>
                            <li>Managed aptitude tests and technical assessments for recruiting companies.</li>
                            <li>Acted as a liaison between students and recruiters to ensure smooth communication.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}