import ProjectCard from "./ProjectCard";

interface Project {
  name: string;
  description: string;
  codeSnippet: string;
  tags: string[];
  screenshot?: string;
  url?: string;
}

interface CategorySectionProps {
  title: string;
  count: number;
  projects: Project[];
}

export default function CategorySection({ title, count, projects }: CategorySectionProps) {
  return (
    <section className="mb-16">
      <div className="flex items-baseline gap-3 mb-8">
        <h2 className="text-2xl font-semibold text-foreground">
          {title}
        </h2>
        <span className="text-sm font-medium text-white bg-accent px-2.5 py-0.5 rounded-full">
          {count}
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {projects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
    </section>
  );
}
