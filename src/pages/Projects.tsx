import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <main>
      <h1>Projects</h1>

      <ProjectCard
        title="CG's Thrift and Drip System Prototype"
        description="A three-stage UI/UX system prototype for a curated thrift shop featuring stock monitoring, order tracking, and credit list management."
        tech="UI/UX Design, Wireframing, Prototyping"
      />
      <ProjectCard
        title="Interactive User Login Interface"
        description="A responsive login interface prototype designed and built while applying Jakob Nielsen's usability heuristics."
        tech="HTML, CSS, JavaScript"
      />
      <ProjectCard
        title="Group Web Application"
        description="A collaborative web development project connected to a PostgreSQL backend with authentication and database storage."
        tech="React, TypeScript, Supabase"
      />
    </main>
  );
}

export default Projects;