import { useState } from "react"
import Navbar from "./components/Navbar"
import ProjectCard from "./components/ProjectCard"
import SearchBar from "./components/SearchBar"
import ProjectForm from "./components/ProjectForm"
import "./App.css"

function App() {

  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Portfolio Website",
      description: "A personal portfolio website built with React.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6"
    },
    {
      id: 2,
      title: "Music App",
      description: "A music streaming interface project.",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f"
    }
  ])

  const [search, setSearch] = useState("")

  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    image: ""
  })

  function handleChange(event) {
    setNewProject({
      ...newProject,
      [event.target.name]: event.target.value
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const project = {
      id: projects.length + 1,
      title: newProject.title,
      description: newProject.description,
      image: newProject.image
    }

    setProjects([...projects, project])

    setNewProject({
      title: "",
      description: "",
      image: ""
    })
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <Navbar />

      <div className="container">
        <SearchBar search={search} setSearch={setSearch} />

        <ProjectForm
          newProject={newProject}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />

        <div className="projects">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App