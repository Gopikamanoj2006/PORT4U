import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import type { PortfolioData } from "@/pages/Builder";

interface MinimalTemplateProps {
  data: PortfolioData;
}

const MinimalTemplate = ({ data }: MinimalTemplateProps) => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        {/* Header */}
        <header className="mb-16 border-b pb-8">
          <h1 className="text-5xl font-bold mb-2 tracking-tight">{data.name}</h1>
          <p className="text-xl text-muted-foreground mb-6">{data.title}</p>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            {data.email && (
              <a href={`mailto:${data.email}`} className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Mail className="w-4 h-4" />
                {data.email}
              </a>
            )}
            {data.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {data.phone}
              </div>
            )}
            {data.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {data.location}
              </div>
            )}
          </div>
        </header>

        {/* About */}
        {data.bio && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-4 uppercase tracking-wide text-sm">About</h2>
            <p className="text-foreground leading-relaxed text-lg">{data.bio}</p>
          </section>
        )}

        {/* Skills */}
        {data.skills.some((s) => s) && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-4 uppercase tracking-wide text-sm">Skills</h2>
            <div className="flex flex-wrap gap-3">
              {data.skills
                .filter((s) => s)
                .map((skill, index) => (
                  <span key={index} className="text-foreground">
                    {skill}
                    {index < data.skills.filter((s) => s).length - 1 && " •"}
                  </span>
                ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {data.experience.some((e) => e.company) && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 uppercase tracking-wide text-sm">Experience</h2>
            <div className="space-y-8">
              {data.experience
                .filter((e) => e.company)
                .map((exp, index) => (
                  <div key={index} className="border-l-2 border-primary pl-6 relative">
                    <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1"></div>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-semibold">{exp.role}</h3>
                        <p className="text-muted-foreground">{exp.company}</p>
                      </div>
                      {exp.duration && <span className="text-sm text-muted-foreground">{exp.duration}</span>}
                    </div>
                    {exp.description && <p className="text-muted-foreground mt-2">{exp.description}</p>}
                  </div>
                ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects.some((p) => p.name) && (
          <section className="mb-16">
            <h2 className="text-2xl font-bold mb-6 uppercase tracking-wide text-sm">Projects</h2>
            <div className="space-y-6">
              {data.projects
                .filter((p) => p.name)
                .map((project, index) => (
                  <div key={index} className="border-b pb-6 last:border-b-0">
                    <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                    {project.description && <p className="text-muted-foreground mb-3">{project.description}</p>}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline inline-flex items-center gap-1 text-sm font-medium"
                      >
                        View Project <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default MinimalTemplate;
