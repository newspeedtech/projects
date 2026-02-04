import { useState } from "react";
import ProjectCard from "./ProjectCard";

const initialProjects = [
  {
    id: 1,
    name: "Project Name 1",
    joined: false,
    hwSets: [
      { name: "HWSet1", current: 50, max: 100 },
      { name: "HWSet2", current: 0, max: 100 },
    ],
  },
  {
    id: 2,
    name: "Project Name 2",
    joined: true,
    hwSets: [
      { name: "HWSet1", current: 50, max: 100 },
      { name: "HWSet2", current: 0, max: 100 },
    ],
  },
  {
    id: 3,
    name: "Project Name 3",
    joined: false,
    hwSets: [
      { name: "HWSet1", current: 0, max: 100 },
      { name: "HWSet2", current: 0, max: 100 },
    ],
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(initialProjects);

  const toggleJoin = (id) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, joined: !p.joined } : p
      )
    );
  };

  return (
    <div>
      <h2>Projects</h2>
      {projects.map((project, idx) => (
        <ProjectCard
          key={project.id}
          project={project}
          onToggleJoin={toggleJoin}
          index={idx}
        />
      ))}
    </div>
  );
}