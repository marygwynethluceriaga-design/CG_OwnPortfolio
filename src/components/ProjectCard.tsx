import { useState } from "react";

type ProjectCardProps = {
  title: string;
  description: string;
  tech: string;
};

function ProjectCard({ title, description, tech }: ProjectCardProps) {
  const [likes, setLikes] = useState(0);

  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <small>{tech}</small>
      <p>
        <button onClick={() => setLikes(likes + 1)}>❤️ {likes}</button>
      </p>
    </div>
  );
}

export default ProjectCard;