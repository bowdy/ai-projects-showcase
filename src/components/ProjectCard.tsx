import Image from "next/image";

interface ProjectCardProps {
  name: string;
  description: string;
  codeSnippet: string;
  tags: string[];
  screenshot?: string;
  url?: string;
}

export default function ProjectCard({ name, description, codeSnippet, tags, screenshot, url }: ProjectCardProps) {
  const Wrapper = url ? "a" : "div";
  const wrapperProps = url ? { href: url, target: "_blank", rel: "noopener noreferrer" } : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={`flex flex-col md:flex-row gap-5 p-6 rounded-xl border border-border bg-white hover:shadow-lg transition-shadow duration-200${url ? " cursor-pointer group" : ""}`}
    >
      {/* Visual — screenshot or code snippet */}
      <div className="w-full md:w-[320px] flex-shrink-0">
        {screenshot ? (
          <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-border">
            <Image
              src={screenshot}
              alt={`${name} screenshot`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 320px"
            />
          </div>
        ) : (
          <div className="code-snippet aspect-video flex items-start overflow-hidden">
            <pre dangerouslySetInnerHTML={{ __html: codeSnippet }} />
          </div>
        )}
      </div>

      {/* Text content */}
      <div className="flex flex-col justify-center gap-3 flex-1 min-w-0">
        <h3 className={`text-xl font-semibold text-foreground leading-tight${url ? " group-hover:text-[#D30B1E] transition-colors" : ""}`}>
          {name}
          {url && (
            <span className="inline-block ml-1.5 text-sm opacity-40 group-hover:opacity-100 transition-opacity">&#8599;</span>
          )}
        </h3>
        <p className="text-[15px] text-muted leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mt-1">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium rounded-full bg-tag-bg text-tag-text"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Wrapper>
  );
}
