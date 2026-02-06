export default function Header() {
    return (
        <div className="w-11/12 max-w-3xl text-center mx-auto min-h-screen pt-32 flex flex-col items-center justify-center gap-4">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/60 shadow-lg bg-gray-200">
                <img
                    src="./assets/Akhil.jpeg"
                    alt="Akhil Kumar profile"
                    className="w-full h-full object-cover"
                />
            </div>
            <h3 className="flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo">
                Hi! I&apos;m Akhil Kumar
                <img src="./assets/hand-icon.png" alt="" className="w-6 mb-1" />
            </h3>
            <h1 className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo">Full-stack developer <br></br>ABV-IIITM Gwalior, India.</h1>
            <p className="max-w-2xl mx-auto font-Ovo">
                Full-stack developer skilled in React, Next.js, Node.js, and MongoDB, with experience building scalable web platforms,
                real-time systems, and performance-optimized applications. Strong problem-solving background and active in competitive
                programming.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
                <a href="#contact"
                    className="px-10 py-2.5 border rounded-full bg-gradient-to-r from-[#b820e6] to-[#da7d20] text-white flex items-center gap-2 dark:border-transparent">
                    contact me <img src="./assets/right-arrow-white.png" alt="" className="w-4" />
                </a>

                <a href="./assets/Akhil Kumar (ABV-IIITM).pdf" download
                    className="px-10 py-2.5 rounded-full border border-gray-300 dark:border-white/25 hover:bg-slate-100/70 dark:hover:bg-darkHover flex items-center gap-2 bg-white dark:bg-transparent dark:text-white">
                    my resume <img src="./assets/download-icon.png" alt="" className="w-4 dark:invert" />
                </a>
            </div>
        </div>
    )
}