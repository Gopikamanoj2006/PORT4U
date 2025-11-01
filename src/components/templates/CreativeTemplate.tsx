import { Mail, Phone, MapPin, ExternalLink, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { PortfolioData } from "@/pages/Builder";

interface CreativeTemplateProps {
  data: PortfolioData;
}

const CreativeTemplate = ({ data }: CreativeTemplateProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10"></div>
        <div className="container mx-auto px-4 max-w-5xl relative">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 mb-4 text-accent">
              <Sparkles className="w-6 h-6" />
              <span className="text-sm font-medium uppercase tracking-wider">Portfolio</span>
            </div>
            <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-700">
              {data.name}
            </h1>
            <p className="text-2xl mb-8 text-foreground/80 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              {data.title}
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              {data.email && (
                <a href={`mailto:${data.email}`} className="flex items-center gap-2 hover:text-primary transition-colors">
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
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-5xl space-y-16">
        {/* About Section */}
        {data.bio && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-accent/20 rounded-full blur-2xl"></div>
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent relative">
                About Me
              </h2>
            </div>
            <Card className="p-8 shadow-glow border-2 border-primary/20 bg-card/50 backdrop-blur-sm">
              <p className="text-lg text-foreground leading-relaxed">{data.bio}</p>
            </Card>
          </section>
        )}

        {/* Skills Section */}
        {data.skills.some((s) => s) && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary/20 rounded-full blur-2xl"></div>
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent relative">
                Skills & Expertise
              </h2>
            </div>
            <Card className="p-8 shadow-glow border-2 border-secondary/20 bg-card/50 backdrop-blur-sm">
              <div className="flex flex-wrap gap-3">
                {data.skills
                  .filter((s) => s)
                  .map((skill, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="text-base px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 hover:from-primary/20 hover:to-secondary/20 transition-all"
                    >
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
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-primary/20 rounded-full blur-2xl"></div>
              <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent relative">
                Work Experience
              </h2>
            </div>
            <div className="space-y-6">
              {data.experience
                .filter((e) => e.company)
                .map((exp, index) => (
                  <Card
                    key={index}
                    className="p-8 shadow-glow border-2 border-accent/20 bg-card/50 backdrop-blur-sm hover:shadow-xl hover:border-accent/40 transition-all"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                        <p className="text-lg font-medium text-primary">{exp.company}</p>
                      </div>
                      {exp.duration && (
                        <Badge variant="outline" className="text-sm">
                          {exp.duration}
                        </Badge>
                      )}
                    </div>
                    {exp.description && <p className="text-muted-foreground mt-4 leading-relaxed">{exp.description}</p>}
                  </Card>
                ))}
            </div>
          </section>
        )}

        {/* Projects Section */}
        {data.projects.some((p) => p.name) && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 pb-16">
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent/20 rounded-full blur-2xl"></div>
              <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent relative">
                Featured Projects
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {data.projects
                .filter((p) => p.name)
                .map((project, index) => (
                  <Card
                    key={index}
                    className="p-8 shadow-glow border-2 border-primary/20 bg-card/50 backdrop-blur-sm hover:shadow-xl hover:border-primary/40 transition-all group"
                  >
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{project.name}</h3>
                    {project.description && <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-accent hover:text-accent/80 font-medium transition-colors"
                      >
                        View Project <ExternalLink className="w-4 h-4" />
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

export default CreativeTemplate;
