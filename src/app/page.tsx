import CategorySection from "@/components/CategorySection";
import { categories } from "@/data/projects";

export default function Home() {
  const totalProjects = categories.reduce((sum, cat) => sum + cat.projects.length, 0);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
          <div className="flex flex-col items-start gap-6">
            <a href="https://manyforce.com" target="_blank" rel="noopener noreferrer" className="text-3xl font-semibold text-foreground tracking-tight no-underline">
              manyforce
            </a>
            <div>
              <h1 className="text-4xl md:text-5xl font-semibold text-foreground leading-tight tracking-tight">
                Built with AI
              </h1>
              <p className="mt-3 text-lg text-muted max-w-2xl">
                {totalProjects} projects built with Claude Code — from API endpoints and web apps to marketing systems, content pipelines, and client deliverables.
              </p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full bg-[#D30B1E] text-white">
                {totalProjects} Projects
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-full bg-tag-bg text-tag-text">
                {categories.length} Categories
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Projects */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {categories.map((category) => (
          <CategorySection
            key={category.title}
            title={category.title}
            count={category.projects.length}
            projects={category.projects}
          />
        ))}
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-sm text-muted">
          Built with Claude Code &middot; Manyforce
        </div>
      </footer>
    </div>
  );
}
