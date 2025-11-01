import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Plus, Trash2, Sparkles } from "lucide-react";
import { toast } from "sonner";

export interface PortfolioData {
  name: string;
  title: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  skills: string[];
  experience: { company: string; role: string; duration: string; description: string }[];
  projects: { name: string; description: string; link: string }[];
  template: "modern" | "minimal" | "creative";
}

const Builder = () => {
  const navigate = useNavigate();
  const [portfolioData, setPortfolioData] = useState<PortfolioData>({
    name: "",
    title: "",
    bio: "",
    email: "",
    phone: "",
    location: "",
    skills: [""],
    experience: [{ company: "", role: "", duration: "", description: "" }],
    projects: [{ name: "", description: "", link: "" }],
    template: "modern",
  });

  const addSkill = () => {
    setPortfolioData({ ...portfolioData, skills: [...portfolioData.skills, ""] });
  };

  const removeSkill = (index: number) => {
    const newSkills = portfolioData.skills.filter((_, i) => i !== index);
    setPortfolioData({ ...portfolioData, skills: newSkills });
  };

  const updateSkill = (index: number, value: string) => {
    const newSkills = [...portfolioData.skills];
    newSkills[index] = value;
    setPortfolioData({ ...portfolioData, skills: newSkills });
  };

  const addExperience = () => {
    setPortfolioData({
      ...portfolioData,
      experience: [...portfolioData.experience, { company: "", role: "", duration: "", description: "" }],
    });
  };

  const removeExperience = (index: number) => {
    const newExperience = portfolioData.experience.filter((_, i) => i !== index);
    setPortfolioData({ ...portfolioData, experience: newExperience });
  };

  const updateExperience = (index: number, field: string, value: string) => {
    const newExperience = [...portfolioData.experience];
    newExperience[index] = { ...newExperience[index], [field]: value };
    setPortfolioData({ ...portfolioData, experience: newExperience });
  };

  const addProject = () => {
    setPortfolioData({
      ...portfolioData,
      projects: [...portfolioData.projects, { name: "", description: "", link: "" }],
    });
  };

  const removeProject = (index: number) => {
    const newProjects = portfolioData.projects.filter((_, i) => i !== index);
    setPortfolioData({ ...portfolioData, projects: newProjects });
  };

  const updateProject = (index: number, field: string, value: string) => {
    const newProjects = [...portfolioData.projects];
    newProjects[index] = { ...newProjects[index], [field]: value };
    setPortfolioData({ ...portfolioData, projects: newProjects });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!portfolioData.name || !portfolioData.title) {
      toast.error("Please fill in at least your name and title");
      return;
    }
    // Store in localStorage for now
    localStorage.setItem("portfolioData", JSON.stringify(portfolioData));
    toast.success("Portfolio created! Redirecting to preview...");
    setTimeout(() => navigate("/preview"), 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" onClick={() => navigate("/")} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            PORT4U Builder
          </h1>
          <div className="w-24" />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
            <Sparkles className="w-6 h-6 text-accent" />
            Build Your Portfolio
          </h2>
          <p className="text-muted-foreground">Fill in your details to create a stunning portfolio</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal Information */}
          <Card className="p-6 shadow-card">
            <h3 className="text-xl font-semibold mb-4 text-primary">Personal Information</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={portfolioData.name}
                  onChange={(e) => setPortfolioData({ ...portfolioData, name: e.target.value })}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <Label htmlFor="title">Professional Title *</Label>
                <Input
                  id="title"
                  value={portfolioData.title}
                  onChange={(e) => setPortfolioData({ ...portfolioData, title: e.target.value })}
                  placeholder="Full Stack Developer"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={portfolioData.email}
                  onChange={(e) => setPortfolioData({ ...portfolioData, email: e.target.value })}
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={portfolioData.phone}
                  onChange={(e) => setPortfolioData({ ...portfolioData, phone: e.target.value })}
                  placeholder="+1 234 567 8900"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={portfolioData.location}
                  onChange={(e) => setPortfolioData({ ...portfolioData, location: e.target.value })}
                  placeholder="San Francisco, CA"
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="bio">Bio / About Me</Label>
                <Textarea
                  id="bio"
                  value={portfolioData.bio}
                  onChange={(e) => setPortfolioData({ ...portfolioData, bio: e.target.value })}
                  placeholder="Tell us about yourself..."
                  rows={4}
                />
              </div>
            </div>
          </Card>

          {/* Skills */}
          <Card className="p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-primary">Skills</h3>
              <Button type="button" variant="outline" size="sm" onClick={addSkill}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-3">
              {portfolioData.skills.map((skill, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={skill}
                    onChange={(e) => updateSkill(index, e.target.value)}
                    placeholder="e.g., React, TypeScript, Node.js"
                  />
                  {portfolioData.skills.length > 1 && (
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeSkill(index)}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Experience */}
          <Card className="p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-primary">Experience</h3>
              <Button type="button" variant="outline" size="sm" onClick={addExperience}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-6">
              {portfolioData.experience.map((exp, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Position {index + 1}</h4>
                    {portfolioData.experience.length > 1 && (
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeExperience(index)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <Input
                      value={exp.company}
                      onChange={(e) => updateExperience(index, "company", e.target.value)}
                      placeholder="Company Name"
                    />
                    <Input
                      value={exp.role}
                      onChange={(e) => updateExperience(index, "role", e.target.value)}
                      placeholder="Job Title"
                    />
                    <Input
                      value={exp.duration}
                      onChange={(e) => updateExperience(index, "duration", e.target.value)}
                      placeholder="2020 - 2023"
                      className="md:col-span-2"
                    />
                    <Textarea
                      value={exp.description}
                      onChange={(e) => updateExperience(index, "description", e.target.value)}
                      placeholder="Describe your role and achievements..."
                      rows={3}
                      className="md:col-span-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Projects */}
          <Card className="p-6 shadow-card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-primary">Projects</h3>
              <Button type="button" variant="outline" size="sm" onClick={addProject}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-6">
              {portfolioData.projects.map((project, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">Project {index + 1}</h4>
                    {portfolioData.projects.length > 1 && (
                      <Button type="button" variant="ghost" size="icon" onClick={() => removeProject(index)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <Input
                    value={project.name}
                    onChange={(e) => updateProject(index, "name", e.target.value)}
                    placeholder="Project Name"
                  />
                  <Textarea
                    value={project.description}
                    onChange={(e) => updateProject(index, "description", e.target.value)}
                    placeholder="Describe your project..."
                    rows={3}
                  />
                  <Input
                    value={project.link}
                    onChange={(e) => updateProject(index, "link", e.target.value)}
                    placeholder="https://project-link.com"
                  />
                </div>
              ))}
            </div>
          </Card>

          {/* Template Selection */}
          <Card className="p-6 shadow-card">
            <h3 className="text-xl font-semibold mb-4 text-primary">Choose Template</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {["modern", "minimal", "creative"].map((template) => (
                <button
                  key={template}
                  type="button"
                  onClick={() =>
                    setPortfolioData({ ...portfolioData, template: template as PortfolioData["template"] })
                  }
                  className={`p-4 border-2 rounded-lg transition-all ${
                    portfolioData.template === template
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <div className="text-center">
                    <div className="font-semibold capitalize mb-1">{template}</div>
                    <div className="text-sm text-muted-foreground">
                      {template === "modern" && "Clean & Professional"}
                      {template === "minimal" && "Simple & Elegant"}
                      {template === "creative" && "Bold & Unique"}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          <div className="flex justify-center">
            <Button type="submit" size="lg" variant="hero" className="px-12">
              Create Portfolio
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default Builder;
