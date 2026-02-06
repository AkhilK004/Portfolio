export default function Footer() {
    return (
        <div className="mt-20">
            <div className="text-center">
                <a href="#top">
                    <img
                        src="/assets/akhil_logo.png"
                        alt="Akhil Kumar logo"
                        className="h-14 sm:h-16 md:h-20 w-auto mx-auto mb-2 object-contain"
                    />
                </a>

                <div className="w-max flex items-center gap-2 mx-auto">
                    <img src="./assets/mail_icon.png" alt="" className="w-5 dark:hidden" />
                    <img src="./assets/mail_icon_dark.png" alt="" className="w-5 hidden dark:block" />

                    <a href="mailto:sonkarrishu1526@gmail.com">sonkarrishu1526@gmail.com</a>
                </div>
            </div>
            <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-3">
                <p>© {new Date().getFullYear()} Akhil Kumar. All rights reserved.</p>
                <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">
                    <li><a href="https://github.com/AkhilK004" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                    <li><a href="https://www.linkedin.com/in/akhilkumar15" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                    <li><a href="https://leetcode.com/u/Akhil152/" target="_blank" rel="noopener noreferrer">LeetCode</a></li>
                    <li><a href="https://leetcode.com/u/Akhil152/" target="_blank" rel="noopener noreferrer">GFG</a></li>
                </ul>
            </div>
        </div>
    )
}