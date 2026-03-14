import type { IProgress } from "../types/about";

function About() {
  const myProgress: IProgress[] = [
    {
      title: 'HTML/CSS',
      progress: 70
    },
    {
      title: 'Java Script',
      progress: 85
    },
    {
      title: 'Vite + React',
      progress: 90
    },
    {
      title: 'UI/UX',
      progress: 75
    },
  ]
  return (
<div className="w-full flex flex-col-reverse md:flex-row justify-between items-center px-6 md:px-16 lg:px-20 py-16 md:py-20 gap-10 bg-gradient-to-br from-blue-950 via-indigo-600 to-blue-800 text-white relative overflow-hidden">
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 blur-[120px] rounded-full"></div>
    <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/20 blur-[150px] rounded-full"></div>
  </div>
  <div className="relative z-10 w-full md:w-1/2 flex flex-col gap-6 text-center md:text-left">
    <h1 className="font-bold text-3xl md:text-5xl font-sans leading-tight drop-shadow-md">
      Hello! I'm <span className="text-purple-300">Inam-Ullah Ali</span>
    </h1>
    <p className="text-base md:text-lg font-sans px-2 md:px-0 text-gray-200 leading-relaxed">
      I'm a passionate front-end developer with expertise in creating dynamic, responsive, and user-friendly web applications. With a strong foundation in HTML, CSS, JavaScript, and modern frameworks, I bring designs to life with clean, efficient code.
    </p>
    <p className="text-base md:text-lg font-sans px-2 md:px-0 text-gray-300 leading-relaxed">
      I love transforming ideas into elegant and functional designs, merging creativity with modern technologies to deliver seamless digital experiences.
    </p>
    <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
      {myProgress.map((prog, index) => (
        <div key={index} className="flex flex-col gap-2">
          <div className="flex justify-between text-sm md:text-base font-semibold text-gray-100">
            <h1>{prog.title}</h1>
            <p>{prog.progress}%</p>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden backdrop-blur-sm">
            <div
              className="bg-gradient-to-r from-purple-200 to-blue-400 h-3 rounded-full transition-all duration-700 ease-in-out"
              style={{ width: prog.progress + "%" }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  </div>
  <div className="relative z-10 flex w-full md:w-1/3 items-center justify-center">
    <div className="relative group w-48 h-48 md:w-72 md:h-72 rounded-full overflow-hidden border-[6px] border-white/40 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] bg-white/10 backdrop-blur-md transition-transform duration-700 hover:scale-105 hover:shadow-[0_0_60px_-10px_rgba(255,255,255,0.5)] animate-float">
      <img className="object-cover w-full h-full rounded-full group-hover:grayscale-0 transition-all duration-700"src="/image/12.jpg"alt="Profile"/>
      <div className="absolute inset-0 bg-gradient-to-tr from-purple-400/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-full"></div>
    </div>
  </div>
</div>
  )
}

export default About
