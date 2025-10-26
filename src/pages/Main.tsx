import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";

const countries = [
  "United States", "United Kingdom", "Canada", "Australia", "India", 
  "Germany", "France", "Japan", "Brazil", "Mexico", "South Africa", 
  "Nigeria", "Kenya", "Singapore", "Malaysia", "Philippines"
];

const Main = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [issue, setIssue] = useState("");
  const [country, setCountry] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (!session?.user) {
        navigate("/");
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      if (!session?.user) {
        navigate("/");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleAnalyze = async () => {
    if (!issue.trim()) {
      toast.error("Please describe your legal issue");
      return;
    }
    if (!country) {
      toast.error("Please select your country");
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-legal-issue", {
        body: { issue, country },
      });

      if (error) throw error;

      setResult(data.advice);
      toast.success("Analysis complete!");
    } catch (error) {
      console.error("Error analyzing issue:", error);
      toast.error("Failed to analyze issue. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Get Legal Guidance
            </h1>
            <p className="text-muted-foreground text-lg">
              Describe your legal issue and receive AI-powered advice tailored to your country
            </p>
          </div>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Describe Your Legal Issue</CardTitle>
              <CardDescription>
                Provide as much detail as possible for accurate guidance
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Your Legal Issue</label>
                <Textarea
                  placeholder="Example: I was involved in a car accident and the other driver is refusing to pay for damages..."
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  rows={6}
                  className="resize-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Select Your Country</label>
                <Select value={country} onValueChange={setCountry}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose your country" />
                  </SelectTrigger>
                  <SelectContent className="bg-card">
                    {countries.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing}
                className="w-full gradient-accent"
                size="lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Get Legal Advice"
                )}
              </Button>
            </CardContent>
          </Card>

          {result && (
            <Card className="mt-8 shadow-card">
              <CardHeader>
                <CardTitle>Legal Guidance for {country}</CardTitle>
                <CardDescription>AI-generated advice based on your situation</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <div className="whitespace-pre-wrap">{result}</div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Main;
