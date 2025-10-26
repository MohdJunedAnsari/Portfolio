import { useState, useEffect } from "react";
import { Sun, Moon, Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <div className="font-sans bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 min-h-screen transition-colors duration-300">
      {/* Navbar */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-white/70 dark:bg-gray-800/60 border-b border-gray-200 dark:border-gray-700 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">
            Juned.dev
          </h1>
          <ul className="hidden md:flex gap-8 font-medium">
            {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-blue-500 transition"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-gray-700" />
            )}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
<section
  id="home"
  className="relative h-screen flex flex-col md:flex-row justify-center items-center text-center md:text-left px-6 pt-20 bg-gradient-to-b from-blue-100 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden"
>
  {/* Animated background blobs */}
  <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-400 opacity-20 rounded-full blur-3xl animate-pulse"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600 opacity-20 rounded-full blur-3xl animate-ping"></div>

  {/* Text Section */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="z-10 md:w-1/2"
  >
    <h2 className="text-5xl md:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-700 via-cyan-500 to-indigo-400 drop-shadow-md">
      Hi, I'm <span className="text-cyan-500">Juned</span> 👋
    </h2>
    <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed">
      Full-Stack Developer • Python & Django • Ethical Hacker
    </p>

    <motion.a
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.97 }}
      href="#projects"
      className="inline-block bg-gradient-to-r from-blue-600 to-cyan-400 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-cyan-300/40 transition-all duration-300"
    >
      🚀 View My Work
    </motion.a>
  </motion.div>

  {/* Developer Image */}
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1, delay: 0.3 }}
    className="mt-10 md:mt-0 md:ml-10 z-10"
  >
    <motion.img
      src="https://cdn.dribbble.com/users/1162077/screenshots/3848914/programmer.gif"
      alt="Developer Illustration"
      className="w-72 md:w-96 rounded-2xl shadow-2xl"
      animate={{
        y: [0, -15, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  </motion.div>
</section>


      {/* About Section */}
<section
  id="about"
  className="relative max-w-6xl mx-auto py-24 px-6 text-center md:text-left overflow-hidden"
>
  {/* Glowing Background Blobs */}
  <div className="absolute top-10 left-10 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl animate-ping"></div>

  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="relative z-10 bg-white/40 dark:bg-gray-900/40 backdrop-blur-md rounded-3xl shadow-xl p-10"
  >
    <motion.h3
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-blue-700 via-cyan-400 to-indigo-500 text-transparent bg-clip-text text-center md:text-left"
    >
      About Me 👨‍💻
    </motion.h3>

    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="text-lg md:text-xl leading-relaxed text-gray-700 dark:text-gray-300"
    >
      I'm{" "}
      <span className="font-semibold text-blue-600 dark:text-cyan-400">
        Mohd Juned Ansari
      </span>
      , a B.Tech graduate passionate about building{" "}
      <span className="text-blue-500 font-medium">modern, scalable web applications</span>.  
      I specialize in{" "}
      <span className="text-cyan-500 font-medium">React</span>,{" "}
      <span className="text-cyan-500 font-medium">Django</span>, and{" "}
      <span className="text-cyan-500 font-medium">Python</span>.  
      Currently, I'm diving deeper into{" "}
      <span className="text-blue-500 font-semibold">AI</span> and{" "}
      <span className="text-blue-500 font-semibold">Ethical Hacking</span> to blend
      intelligence with security in my projects.  
    </motion.p>

    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="text-center md:text-left"
    >
      <a
        href="/resume.pdf"
        className="inline-block mt-8 bg-gradient-to-r from-blue-600 to-cyan-400 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-cyan-300/40 transition-all duration-300"
      >
        📄 Download Resume
      </a>
    </motion.div>
  </motion.div>
</section>

     {/* Projects Section */}
<section
  id="projects"
  className="relative bg-gradient-to-b from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-24 px-6 overflow-hidden"
>
  {/* Animated gradient background blobs */}
  <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-ping"></div>

  <div className="relative z-10 max-w-6xl mx-auto text-center">
    <motion.h3
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-blue-700 via-cyan-500 to-indigo-500 text-transparent bg-clip-text"
    >
      🚀 Featured Projects
    </motion.h3>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
      {[
        {
          title: "SmartLearnAI",
          desc: "An AI-powered e-learning platform with adaptive lessons, chatbot, and quizzes.",
          tech: "React, Django, OpenAI",
        },
        {
          title: "Donation Platform",
          desc: "A Razorpay-integrated donation system with email confirmations and success pages.",
          tech: "React, Django, Razorpay",
        },
        {
          title: "AI Chatbot",
          desc: "A Django + React chatbot with markdown, code formatting, and voice input support.",
          tech: "Django REST, React, OpenAI API",
        },
      ].map((p, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -10, scale: 1.03 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-md border border-gray-200/30 dark:border-gray-700/30 rounded-2xl p-8 shadow-lg hover:shadow-cyan-300/30 transition-all duration-300"
        >
          {/* Glow border effect */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-400 opacity-0 hover:opacity-10 transition-opacity duration-500"></div>

          <h4 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
            {p.title}
          </h4>
          <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
            {p.desc}
          </p>
          <span className="text-sm font-medium text-cyan-600 dark:text-cyan-400 block mb-4">
            {p.tech}
          </span>

          <div className="flex justify-center gap-6">
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="#"
              className="flex items-center gap-2 text-blue-600 hover:text-cyan-500 transition-colors"
            >
              <ExternalLink size={18} /> <span>Live</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              href="#"
              className="flex items-center gap-2 text-gray-800 dark:text-gray-200 hover:text-cyan-500 transition-colors"
            >
              <Github size={18} /> <span>GitHub</span>
            </motion.a>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

{/* Skills Section */}
<section
  id="skills"
  className="relative py-24 px-6 bg-gradient-to-b from-white via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden"
>
  {/* Animated background orbs */}
  <div className="absolute -top-16 -left-16 w-72 h-72 bg-cyan-400/20 blur-3xl rounded-full animate-pulse"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/20 blur-3xl rounded-full animate-ping"></div>

  <div className="relative z-10 max-w-5xl mx-auto text-center">
    <motion.h3
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-4xl font-extrabold mb-12 bg-gradient-to-r from-blue-700 via-cyan-500 to-indigo-500 text-transparent bg-clip-text"
    >
      🧠 Skills & Tools
    </motion.h3>

    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6 justify-items-center">
      {[
        { name: "React", icon: "⚛️" },
        { name: "Python", icon: "🐍" },
        { name: "Django", icon: "🕸️" },
        { name: "Tailwind", icon: "💨" },
        { name: "Git", icon: "🔧" },
        { name: "Linux", icon: "🐧" },
      ].map((skill, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.15, rotate: 2 }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
          viewport={{ once: true }}
          className="relative bg-white/60 dark:bg-gray-800/50 border border-gray-200/30 dark:border-gray-700/30 backdrop-blur-lg shadow-lg rounded-xl px-5 py-4 flex flex-col items-center justify-center text-center hover:shadow-cyan-400/40 transition-all duration-300 group"
        >
          <span className="text-3xl mb-2 group-hover:animate-bounce">
            {skill.icon}
          </span>
          <span className="font-semibold text-gray-800 dark:text-gray-100">
            {skill.name}
          </span>

          {/* Glow ring on hover */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-400 opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
        </motion.div>
      ))}
    </div>
  </div>
</section>


     {/* Contact Section */}
<section
  id="contact"
  className="relative py-24 px-6 bg-gradient-to-b from-white via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden"
>
  {/* Animated background blobs */}
  <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
  <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-ping"></div>

  <div className="relative z-10 max-w-3xl mx-auto text-center">
    <motion.h3
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-blue-700 via-cyan-500 to-indigo-500 text-transparent bg-clip-text"
    >
      📬 Get In Touch
    </motion.h3>

    <motion.p
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="mb-8 text-gray-700 dark:text-gray-300 text-lg"
    >
      Let's collaborate or discuss exciting opportunities!
    </motion.p>

    {/* Social Icons */}
    <div className="flex justify-center gap-6 mb-10">
      {[{
        icon: <Mail size={24} />,
        href: "mailto:juned@example.com",
      },{
        icon: <Github size={24} />,
        href: "https://github.com/junedansari",
      },{
        icon: <Linkedin size={24} />,
        href: "https://linkedin.com/in/junedansari",
      }].map((social, i) => (
        <motion.a
          key={i}
          href={social.href}
          whileHover={{ scale: 1.2, rotate: 10 }}
          className="p-4 rounded-full bg-white/60 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 shadow-lg hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-400 hover:text-white transition-all duration-300"
        >
          {social.icon}
        </motion.a>
      ))}
    </div>

    {/* Contact Form */}
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-gray-200/30 dark:border-gray-700/30"
    >
      <input
        type="text"
        placeholder="Your Name"
        className="w-full mb-4 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="w-full mb-4 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
      />
      <textarea
        rows="5"
        placeholder="Your Message"
        className="w-full mb-4 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-transparent focus:ring-2 focus:ring-blue-500 outline-none transition"
      ></textarea>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        type="submit"
        className="w-full bg-gradient-to-r from-blue-600 to-cyan-400 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-cyan-300/40 transition-all duration-300"
      >
        Send Message
      </motion.button>
    </motion.form>
  </div>
</section>

     {/* Footer */}
<footer className="relative py-8 bg-gradient-to-r from-blue-600 to-cyan-400 dark:from-gray-800 dark:to-gray-900 text-white overflow-hidden">
  {/* Floating Background Blobs */}
  <div className="absolute -top-10 -left-10 w-64 h-64 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
  <div className="absolute -bottom-10 -right-10 w-80 h-80 bg-cyan-400/30 rounded-full blur-3xl animate-ping"></div>

  <div className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between px-6">
    <p className="mb-4 md:mb-0 text-sm">
      © {new Date().getFullYear()} Mohd Juned Ansari — All rights reserved.
    </p>
    <div className="flex gap-4">
      {[{
        icon: <Github size={20} />,
        href: "https://github.com/junedansari"
      },{
        icon: <Linkedin size={20} />,
        href: "https://linkedin.com/in/junedansari"
      },{
        icon: <Mail size={20} />,
        href: "mailto:juned@example.com"
      }].map((social, i) => (
        <motion.a
          key={i}
          href={social.href}
          whileHover={{ scale: 1.2, rotate: 10 }}
          className="p-2 rounded-full bg-white/30 dark:bg-gray-800/50 border border-white/20 dark:border-gray-700 shadow hover:bg-white/50 dark:hover:bg-gray-700 transition-all duration-300"
        >
          {social.icon}
        </motion.a>
      ))}
    </div>
  </div>
</footer>

    </div>
  );
}
