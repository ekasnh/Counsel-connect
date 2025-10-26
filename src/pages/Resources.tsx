import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Scale, Shield, Users, Phone, FileText, AlertCircle } from "lucide-react";

const Resources = () => {
  const resources = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "National Consumer Helpline",
      description: "File complaints about consumer rights violations and unfair trade practices",
      url: "https://consumerhelpline.gov.in/",
      country: "India"
    },
    {
      icon: <AlertCircle className="h-8 w-8" />,
      title: "Cyber Crime Reporting",
      description: "Report cybercrime incidents and online fraud",
      url: "https://cybercrime.gov.in/",
      country: "India"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "National Human Rights Commission",
      description: "File complaints related to human rights violations",
      url: "https://nhrc.nic.in/",
      country: "India"
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: "Women's Helpline",
      description: "24/7 emergency response for women in distress",
      url: "https://www.india.gov.in/spotlight/women-helpline",
      country: "India"
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "RTI Online Portal",
      description: "File Right to Information requests with government departments",
      url: "https://rtionline.gov.in/",
      country: "India"
    },
    {
      icon: <Scale className="h-8 w-8" />,
      title: "Legal Services Authorities",
      description: "Access free legal aid and services",
      url: "https://nalsa.gov.in/",
      country: "India"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Consumer Financial Protection Bureau",
      description: "File complaints about financial products and services",
      url: "https://www.consumerfinance.gov/complaint/",
      country: "United States"
    },
    {
      icon: <AlertCircle className="h-8 w-8" />,
      title: "IC3 - Cyber Crime Center",
      description: "Report internet crime and cybercrime incidents",
      url: "https://www.ic3.gov/",
      country: "United States"
    },
    {
      icon: <Phone className="h-8 w-8" />,
      title: "National Domestic Violence Hotline",
      description: "24/7 support for domestic violence victims",
      url: "https://www.thehotline.org/",
      country: "United States"
    },
    {
      icon: <Scale className="h-8 w-8" />,
      title: "Legal Aid Society",
      description: "Free legal services for low-income individuals",
      url: "https://www.lsc.gov/what-legal-aid/find-legal-aid",
      country: "United States"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Legal Resources
            </h1>
            <p className="text-xl text-muted-foreground">
              Important complaint portals and legal assistance resources
            </p>
          </div>

          <Card className="mb-8 shadow-card">
            <CardHeader>
              <CardTitle>About These Resources</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>
                Below you'll find verified links to official government portals and helplines 
                where you can file complaints, report crimes, or seek legal assistance. These 
                resources are organized by country and cover various legal domains including 
                consumer rights, cybercrime, human rights, and more.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <Card key={index} className="shadow-card hover:shadow-glow transition-all group">
                <CardHeader>
                  <div className="mb-3 text-primary">{resource.icon}</div>
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                  <CardDescription>
                    <span className="inline-block px-2 py-1 text-xs rounded-full bg-primary/10 text-primary mb-2">
                      {resource.country}
                    </span>
                    <p>{resource.description}</p>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    asChild 
                    className="w-full group-hover:scale-105 transition-transform"
                    variant="outline"
                  >
                    <a 
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      Visit Portal
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-8 shadow-card">
            <CardHeader>
              <CardTitle>Need More Resources?</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              <p>
                This list is continuously updated with verified resources. If you need resources 
                for other countries or specific legal domains, please use our main legal advice 
                feature or contact us with your suggestions.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Resources;
