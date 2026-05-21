function ProjectForm({ newProject, handleChange, handleSubmit }) {
  return (
    <form onSubmit={handleSubmit} className="form">

      <input
        type="text"
        name="title"
        placeholder="Project title"
        value={newProject.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="description"
        placeholder="Project description"
        value={newProject.description}
        onChange={handleChange}
      />

      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={newProject.image}
        onChange={handleChange}
      />

      <button type="submit">Add Project</button>

    </form>
  )
}

export default ProjectForm