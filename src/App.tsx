import {
  SiElectron,
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si';
import {
  FaGithub,
  FaComments,
  FaExclamationCircle,
  FaRocket,
} from 'react-icons/fa';

const REPO_URL =
  'https://github.com/martink-rsa/quickstarter-5-electron-with-react-vite-typescript-tailwind-css';

const techStack = [
  { name: 'Electron', icon: SiElectron, color: '#47848F' },
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'Vite', icon: SiVite, color: '#646CFF' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
];

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-8">
      <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-2xl p-10 max-w-lg w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 mb-6 shadow-lg shadow-blue-500/25">
            <SiElectron className="text-white text-3xl" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-3 tracking-tight">
            Quickstarter 5
          </h1>
          <p className="text-slate-400 leading-relaxed">
            A modern Electron desktop application starter with React, Vite,
            TypeScript, and Tailwind CSS.
          </p>
        </div>

        <div className="mb-8">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 text-center">
            Tech Stack
          </h2>
          <div className="grid grid-cols-5 gap-3">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="group flex flex-col items-center gap-2 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-200 cursor-default"
                title={tech.name}
              >
                <tech.icon
                  className="text-2xl transition-transform duration-200 group-hover:scale-110"
                  style={{ color: tech.color }}
                />
                <span className="text-xs text-slate-400 font-medium text-center">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 text-center">
            Get Started
          </h2>
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50 text-center">
            <code className="text-sm text-emerald-400 font-mono">
              npm install && npm start
            </code>
          </div>
        </div>

        <a
          href="https://www.theroadtodev.com"
          target="_blank"
          rel="noopener noreferrer"
          className="block mb-8 p-4 rounded-2xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 hover:from-orange-400 hover:via-pink-400 hover:to-purple-500 shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 transition-all duration-300 group hover:scale-[1.02]"
        >
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
              <FaRocket className="text-2xl text-white group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-white">The Road to Dev</p>
              <p className="text-xs text-white/80 mt-0.5">
                Learn web development, software development, AI media
                generation, and more for free
              </p>
              <p className="text-xs text-white/60 mt-1 font-mono">
                www.theroadtodev.com
              </p>
            </div>
          </div>
        </a>

        <div className="border-t border-white/10 pt-6">
          <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 text-center">
            Links
          </h2>
          <div className="flex flex-col gap-3">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all duration-200 group"
            >
              <FaGithub className="text-xl text-slate-400 group-hover:text-white transition-colors" />
              <div className="flex-1">
                <div className="text-sm font-medium text-white">Repository</div>
                <div className="text-xs text-slate-500">
                  View source code on GitHub
                </div>
              </div>
            </a>
            <a
              href={`${REPO_URL}/discussions`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all duration-200 group"
            >
              <FaComments className="text-xl text-slate-400 group-hover:text-white transition-colors" />
              <div className="flex-1">
                <div className="text-sm font-medium text-white">
                  Discussions
                </div>
                <div className="text-xs text-slate-500">
                  Ask questions and share ideas
                </div>
              </div>
            </a>
            <a
              href={`${REPO_URL}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all duration-200 group"
            >
              <FaExclamationCircle className="text-xl text-slate-400 group-hover:text-white transition-colors" />
              <div className="flex-1">
                <div className="text-sm font-medium text-white">Issues</div>
                <div className="text-xs text-slate-500">
                  Report bugs and request features
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
