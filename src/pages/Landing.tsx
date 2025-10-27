import { useNavigate } from "react-router-dom";
import { Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import ParticleBackground from "@/components/ParticleBackground";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden">
      <ParticleBackground />
      
      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-4 pt-32 pb-20 text-center">
        <div className="mb-8 flex justify-center animate-fade-in">
          <div className="rounded-full bg-primary/10 p-6 shadow-glow">
            <Scale className="h-20 w-20 text-primary" />
          </div>
        </div>
        
        <h1 className="mb-6 text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent animate-fade-in">
          Counsel Connect
        </h1>
        
        <p className="mb-8 text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto animate-fade-in">
          Empowering individuals with AI-powered legal guidance tailored to your country's laws and regulations
        </p>
        
        <div className="mb-12 flex justify-center gap-8 text-sm text-muted-foreground animate-fade-in">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent"></div>
            <span>Instant AI Analysis</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent"></div>
            <span>Country-Specific Laws</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent"></div>
            <span>Free Resources</span>
          </div>
        </div>
        
        <Button
          onClick={() => navigate("/main")}
          size="lg"
          className="gradient-hero text-lg px-8 py-6 shadow-glow hover:scale-105 transition-transform animate-fade-in"
        >
          Get Started - It's Free
        </Button>
      </section>

      {/* Features Section */}
      <section className="relative z-10 bg-card/50 backdrop-blur-sm py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Your Legal Rights, <span className="text-primary">Simplified</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            Navigate complex legal issues with confidence using AI-powered guidance
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-lg p-8 shadow-card border border-border hover:shadow-glow transition-all">
              <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <Scale className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI Legal Analysis</h3>
              <p className="text-muted-foreground">
                Describe your situation and receive instant, comprehensive legal guidance powered by advanced AI technology
              </p>
            </div>

            <div className="bg-card rounded-lg p-8 shadow-card border border-border hover:shadow-glow transition-all">
              <div className="bg-accent/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg className="h-7 w-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Country-Specific Laws</h3>
              <p className="text-muted-foreground">
                Get advice tailored to your country's specific legal framework, regulations, and judicial precedents
              </p>
            </div>

            <div className="bg-card rounded-lg p-8 shadow-card border border-border hover:shadow-glow transition-all">
              <div className="bg-primary-glow/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                <svg className="h-7 w-7 text-primary-glow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Legal Resources</h3>
              <p className="text-muted-foreground">
                Access verified complaint portals, helplines, and official legal aid resources for immediate action
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            How It <span className="text-accent">Works</span>
          </h2>
          
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="flex gap-6 items-start">
              <div className="bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Describe Your Issue</h3>
                <p className="text-muted-foreground">
                  Explain your legal concern in plain language and select your country for jurisdiction-specific guidance
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-accent text-accent-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Get Expert AI Guidance</h3>
                <p className="text-muted-foreground">
                  Receive detailed legal steps, applicable laws, and actionable advice tailored to your situation
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-primary-glow text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Take Action</h3>
                <p className="text-muted-foreground">
                  Use our curated resources to file complaints, contact authorities, or seek further legal assistance
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 bg-card/50 backdrop-blur-sm py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Understand Your Rights?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of individuals who have found clarity in their legal matters
          </p>
          <Button
            onClick={() => navigate("/main")}
            size="lg"
            className="gradient-hero text-lg px-8 py-6 shadow-glow hover:scale-105 transition-transform"
          >
            Start Your Free Consultation
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 Counsel Connect. Empowering legal awareness through technology.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
