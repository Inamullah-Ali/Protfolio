import { Route, Routes } from "react-router"
import Header from "./components/header"
import Home from "./pages/home"
import Project from "./pages/projects"

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route index element={<Home />} />
        <Route path="/projects" element={<Project />} />
      </Routes>
    </>
  )
}

export default App