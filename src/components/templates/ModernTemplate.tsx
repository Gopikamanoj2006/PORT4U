import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { PortfolioData } from "@/pages/Builder";

interface ModernTemplateProps {
  data: PortfolioData;
}

const ModernTemplate = ({ data }: ModernTemplateProps) => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary to-secondary text-primary-foreground py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
              {data.name}
            </h1>
            <p className="text-2xl mb-6 opacity-90 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              {data.title}
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              {data.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  {data.email}
                </div>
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
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-4xl space-y-12">
        {/* About Section */}
        {data.bio && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h2 className="text-3xl font-bold mb-6 text-primary">About Me</h2>
            <Card className="p-6 shadow-card">
              <p className="text-foreground leading-relaxed">{data.bio}</p>
            </Card>
          </section>
        )}

        {/* Skills Section */}
        {data.skills.some((s) => s) && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <h2 className="text-3xl font-bold mb-6 text-primary">Skills</h2>
            <Card className="p-6 shadow-card">
              <div className="flex flex-wrap gap-2">
                {data.skills
                  .filter((s) => s)
                  .map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-sm px-3 py-1">
                      {skill}
                    </Badge>
                  ))}
              </div>
            </Card>
          </section>
        )}

        {/* Experience Section */}
        {data.experience.some((e) => e.company) && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            <h2 className="text-3xl font-bold mb-6 text-primary">Experience</h2>
            <div className="space-y-4">
              {data.experience
                .filter((e) => e.company)
                .map((exp, index) => (
                  <Card key={index} className="p-6 shadow-card hover:shadow-glow transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-xl font-semibold">{exp.role}</h3>
                        <p className="text-primary font-medium">{exp.company}</p>
                      </div>
                      {exp.duration && <span className="text-sm text-muted-foreground">{exp.duration}</span>}
                    </div>
                    {exp.description && <p className="text-muted-foreground mt-3">{exp.description}</p>}
                  </Card>
                ))}
            </div>
          </section>
        )}

        {/* Projects Section */}
        {data.projects.some((p) => p.name) && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <h2 className="text-3xl font-bold mb-6 text-primary">Projects</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {data.projects
                .filter((p) => p.name)
                .map((project, index) => (
                  <Card key={index} className="p-6 shadow-card hover:shadow-glow transition-shadow">
                    <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                    {project.description && <p className="text-muted-foreground mb-4">{project.description}</p>}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-sm font-medium"
                      >
                        View Project <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </Card>
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;
