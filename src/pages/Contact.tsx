import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Get In Touch
            </h1>
            <p className="text-xl text-muted-foreground">
              Have questions or feedback? We'd love to hear from you
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="shadow-card hover:shadow-glow transition-shadow">
              <CardHeader>
                <div className="mb-4">
                  <MessageSquare className="h-12 w-12 text-primary" />
                </div>
                <CardTitle>Join Our Community</CardTitle>
                <CardDescription>
                  Connect with us on Matrix for real-time support and discussions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  asChild 
                  className="w-full gradient-hero"
                  size="lg"
                >
                  <a 
                    href="https://matrix.to/#/!IJdUDeRmwSUjKOSmHi:matrix.org?via=matrix.org"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Join Matrix Community
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-glow transition-shadow">
              <CardHeader>
                <div className="mb-4">
                  <Mail className="h-12 w-12 text-primary" />
                </div>
                <CardTitle>Email Us</CardTitle>
                <CardDescription>
                  Send us an email for inquiries or support requests
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  asChild 
                  className="w-full gradient-accent"
                  size="lg"
                >
                  <a href="mailto:ekanshagarwal9090@gmail.com">
                    Send Email
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8 shadow-card">
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Is the legal advice legally binding?</h3>
                <p className="text-muted-foreground">
                  No, the advice provided by Counsel Connect is for informational purposes only 
                  and should not be considered as formal legal counsel. Always consult with a 
                  qualified attorney for specific legal matters.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">How accurate is the AI guidance?</h3>
                <p className="text-muted-foreground">
                  Our AI is trained on extensive legal knowledge and strives to provide accurate, 
                  country-specific guidance. However, laws are complex and constantly evolving, 
                  so we recommend verifying any critical information with local legal experts.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Is my information kept private?</h3>
                <p className="text-muted-foreground">
                  Yes, we take privacy seriously. Your legal queries are processed securely, 
                  and we do not share your personal information with third parties.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Contact;
