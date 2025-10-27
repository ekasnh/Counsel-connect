import { useState } from "react";
import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ParticleBackground";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Lightbulb } from "lucide-react";

const Suggestions = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    suggestion: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: "Suggestion submitted!",
      description: "Thank you for your feedback. We appreciate your input.",
    });

    setFormData({ name: "", email: "", suggestion: "" });
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <ParticleBackground />
      <Navbar />
      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <Lightbulb className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Provide Suggestions
            </h1>
            <p className="text-muted-foreground text-lg">
              We value your feedback! Share your ideas to help us improve.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Share Your Ideas</CardTitle>
              <CardDescription>
                Your suggestions help us make Counsel Connect better for everyone.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name (Optional)</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email (Optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="suggestion">Your Suggestion *</Label>
                  <Textarea
                    id="suggestion"
                    placeholder="Tell us your ideas for improvement..."
                    className="min-h-[150px]"
                    required
                    value={formData.suggestion}
                    onChange={(e) =>
                      setFormData({ ...formData, suggestion: e.target.value })
                    }
                  />
                </div>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Suggestion"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Suggestions;
