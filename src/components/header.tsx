import type { IHeader } from "../types/header"

function Header() {
  const headerItems:IHeader[]=[
    {
      title: "Home",
      path:'/'
    },
    {
      title:"About",
      path:'/#about'
    },
    {
      title:"Services",
      path:'/#services'
    },
    {
      title:"Projects",
      path:'/#projects'
    },
    {
      title:"Experience",
      path:'/#experience'
    },
    {
      title:"Contact",
      path:'/#contact'
    },
  ]
  return (
<header className="bg-gradient-to-r from-blue-900 to-blue-800 mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-4 text-white">
  <h1 className="text-2xl font-bold tracking-wider mb-2 md:mb-0">IA</h1>
  <div className="hidden md:flex space-x-6 text-base font-medium">
    {
      headerItems.map((item, index)=>(
        <p key={index} className="hover:text-gray-200 transition cursor-pointer ">{item.title}</p>
      ))
    }
  </div>
  <div className="flex md:hidden flex-wrap justify-center gap-3 text-sm font-medium">
        {[headerItems[0], headerItems[1], headerItems[5]].map((item, index) => (
          <p key={index} className="hover:text-gray-200 cursor-pointer">
            {item.title}
          </p>
        ))}
  </div>
</header>

  )
}

export default Header
