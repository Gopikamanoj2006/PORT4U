import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, Share2, Edit, Palette } from "lucide-react";
import { toast } from "sonner";
import type { PortfolioData } from "./Builder";
import ModernTemplate from "@/components/templates/ModernTemplate";
import MinimalTemplate from "@/components/templates/MinimalTemplate";
import CreativeTemplate from "@/components/templates/CreativeTemplate";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Preview = () => {
  const navigate = useNavigate();
  const [portfolioData, setPortfolioData] = useState<PortfolioData | null>(null);
  const [currentTemplate, setCurrentTemplate] = useState<PortfolioData["template"]>("modern");

  useEffect(() => {
    const data = localStorage.getItem("portfolioData");
    if (data) {
      const parsed = JSON.parse(data);
      setPortfolioData(parsed);
      setCurrentTemplate(parsed.template);
    } else {
      toast.error("No portfolio data found");
      navigate("/builder");
    }
  }, [navigate]);

  const handleDownload = () => {
    toast.success("Download feature coming soon!");
  };

  const handleShare = () => {
    const shareUrl = window.location.origin + "/preview";
    navigator.clipboard.writeText(shareUrl);
    toast.success("Link copied to clipboard!");
  };

  const changeTemplate = (template: PortfolioData["template"]) => {
    setCurrentTemplate(template);
    toast.success(`Template changed to ${template}!`);
  };

  if (!portfolioData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  const renderTemplate = () => {
    switch (currentTemplate) {
      case "minimal":
        return <MinimalTemplate data={portfolioData} />;
      case "creative":
        return <CreativeTemplate data={portfolioData} />;
      default:
        return <ModernTemplate data={portfolioData} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Action Bar */}
      <div className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
          <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Home
          </Button>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => navigate("/builder")} className="gap-2">
              <Edit className="w-4 h-4" />
              Edit
            </Button>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Palette className="w-4 h-4" />
                  Change Style
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Choose Template</DialogTitle>
                  <DialogDescription>Select a different style for your portfolio</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  {["modern", "minimal", "creative"].map((template) => (
                    <button
                      key={template}
                      onClick={() => changeTemplate(template as PortfolioData["template"])}
                      className={`p-4 border-2 rounded-lg transition-all text-left ${
                        currentTemplate === template
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="font-semibold capitalize mb-1">{template}</div>
                      <div className="text-sm text-muted-foreground">
                        {template === "modern" && "Clean & Professional"}
                        {template === "minimal" && "Simple & Elegant"}
                        {template === "creative" && "Bold & Unique"}
                      </div>
                    </button>
                  ))}
                </div>
              </DialogContent>
            </Dialog>

            <Button variant="outline" size="sm" onClick={handleShare} className="gap-2">
              <Share2 className="w-4 h-4" />
              Share
            </Button>

            <Button variant="default" size="sm" onClick={handleDownload} className="gap-2">
              <Download className="w-4 h-4" />
              Download
            </Button>
          </div>
        </div>
      </div>

      {/* Portfolio Preview */}
      <div className="w-full">{renderTemplate()}</div>
    </div>
  );
};

export default Preview;
