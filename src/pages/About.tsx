import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Scale, Globe, Shield, Zap } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Scale className="h-10 w-10 text-primary" />,
      title: "Expert Legal Guidance",
      description: "Get instant access to comprehensive legal advice powered by advanced AI technology trained on legal knowledge."
    },
    {
      icon: <Globe className="h-10 w-10 text-primary" />,
      title: "Country-Specific Laws",
      description: "Receive guidance tailored to your country's legal system, ensuring relevant and applicable advice."
    },
    {
      icon: <Shield className="h-10 w-10 text-primary" />,
      title: "Know Your Rights",
      description: "Understand your legal rights and protections under your country's laws and regulations."
    },
    {
      icon: <Zap className="h-10 w-10 text-primary" />,
      title: "Instant Analysis",
      description: "Get quick insights and potential steps to take, saving time and helping you act faster."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              About Counsel Connect
            </h1>
            <p className="text-xl text-muted-foreground">
              Empowering people with accessible legal guidance
            </p>
          </div>

          <Card className="mb-8 shadow-card">
            <CardHeader>
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Counsel Connect was created to bridge the gap between people and legal knowledge. 
                We believe everyone deserves access to basic legal guidance, regardless of their 
                location or financial situation.
              </p>
              <p>
                Using cutting-edge AI technology, we provide instant, country-specific legal advice 
                that helps you understand your rights and the potential steps you can take when 
                facing legal issues.
              </p>
              <p className="font-semibold text-foreground">
                Important: While our AI provides helpful guidance, it is not a substitute for 
                professional legal advice from a qualified attorney. For serious legal matters, 
                we always recommend consulting with a licensed legal professional.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-card hover:shadow-glow transition-shadow">
                <CardHeader>
                  <div className="mb-4">{feature.icon}</div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-8 shadow-card">
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Describe Your Issue</h3>
                  <p className="text-muted-foreground">
                    Tell us about your legal situation in as much detail as possible.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Select Your Country</h3>
                  <p className="text-muted-foreground">
                    Choose your country to get region-specific legal guidance.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Receive AI-Powered Advice</h3>
                  <p className="text-muted-foreground">
                    Get instant guidance on potential steps and relevant laws.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default About;
