import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Sparkles, Zap, Palette, Download, Share2, Edit } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Create your portfolio in minutes, not hours",
    },
    {
      icon: Palette,
      title: "Multiple Templates",
      description: "Choose from Modern, Minimal, or Creative styles",
    },
    {
      icon: Edit,
      title: "Easy to Edit",
      description: "Make changes anytime with our intuitive builder",
    },
    {
      icon: Download,
      title: "Download & Share",
      description: "Export your portfolio or share with a link",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b sticky top-0 bg-card/80 backdrop-blur-sm z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-accent" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              PORT4U
            </h1>
          </div>
          <Button variant="outline" onClick={() => navigate("/builder")}>
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,hsl(var(--primary)/0.1),transparent)]"></div>
        <div className="container mx-auto px-4 text-center relative">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Build Your Professional Portfolio</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Create Stunning Portfolios in Minutes
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              PORT4U helps you create beautiful, professional portfolios without any design skills. Choose from multiple
              templates and customize to your style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <Button size="lg" variant="hero" onClick={() => navigate("/builder")} className="text-lg px-8">
                Start Building Free
                <Sparkles className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/preview")} className="text-lg px-8">
                View Examples
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose PORT4U?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create and share your professional portfolio
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-6 shadow-card hover:shadow-glow transition-all bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-700"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Choose Your Style</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Three distinct templates to match your personality and profession
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Modern", desc: "Clean & Professional", color: "from-primary to-secondary" },
              { name: "Minimal", desc: "Simple & Elegant", color: "from-secondary to-accent" },
              { name: "Creative", desc: "Bold & Unique", color: "from-accent to-primary" },
            ].map((template, index) => (
              <Card
                key={index}
                className="p-8 shadow-card hover:shadow-glow transition-all cursor-pointer group bg-card/50 backdrop-blur-sm"
              >
                <div className={`w-full h-40 bg-gradient-to-br ${template.color} rounded-lg mb-6 group-hover:scale-105 transition-transform`}></div>
                <h3 className="text-2xl font-bold mb-2">{template.name}</h3>
                <p className="text-muted-foreground">{template.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-secondary to-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent)]"></div>
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Ready to Build Your Portfolio?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals showcasing their work with PORT4U
          </p>
          <Button size="lg" variant="secondary" onClick={() => navigate("/builder")} className="text-lg px-10 shadow-xl">
            Get Started Now
            <Sparkles className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            Made with <Sparkles className="w-4 h-4 text-accent" /> by PORT4U
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
