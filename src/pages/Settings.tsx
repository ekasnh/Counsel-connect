import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Moon, Sun } from "lucide-react";
import { toast } from "sonner";

const countries = [
  "United States", "United Kingdom", "Canada", "Australia", "India", 
  "Germany", "France", "Japan", "Brazil", "Mexico", "South Africa", 
  "Nigeria", "Kenya", "Singapore", "Malaysia", "Philippines"
];

const Settings = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [defaultCountry, setDefaultCountry] = useState("");

  useEffect(() => {
    // Load preferences from localStorage
    const isDark = localStorage.getItem("darkMode") === "true";
    const savedCountry = localStorage.getItem("defaultCountry") || "";
    
    setDarkMode(isDark);
    setDefaultCountry(savedCountry);
    
    if (isDark) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const handleDarkModeToggle = (checked: boolean) => {
    setDarkMode(checked);
    localStorage.setItem("darkMode", checked.toString());
    
    if (checked) {
      document.documentElement.classList.add("dark");
      toast.success("Dark mode enabled");
    } else {
      document.documentElement.classList.remove("dark");
      toast.success("Light mode enabled");
    }
  };

  const handleCountryChange = (value: string) => {
    setDefaultCountry(value);
    localStorage.setItem("defaultCountry", value);
    toast.success(`Default country set to ${value}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Settings
            </h1>
            <p className="text-muted-foreground text-lg">
              Customize your Counsel Connect experience
            </p>
          </div>

          <div className="space-y-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>
                  Customize how Counsel Connect looks on your device
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {darkMode ? (
                      <Moon className="h-5 w-5 text-primary" />
                    ) : (
                      <Sun className="h-5 w-5 text-primary" />
                    )}
                    <div>
                      <Label htmlFor="dark-mode" className="text-base font-medium">
                        Dark Mode
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        Switch between light and dark themes
                      </p>
                    </div>
                  </div>
                  <Switch
                    id="dark-mode"
                    checked={darkMode}
                    onCheckedChange={handleDarkModeToggle}
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Preferences</CardTitle>
                <CardDescription>
                  Set your default preferences for legal advice
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="default-country" className="text-base font-medium">
                    Default Country
                  </Label>
                  <p className="text-sm text-muted-foreground mb-3">
                    Pre-select your country when requesting legal advice
                  </p>
                  <Select value={defaultCountry} onValueChange={handleCountryChange}>
                    <SelectTrigger id="default-country">
                      <SelectValue placeholder="Select your country" />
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
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>About Your Account</CardTitle>
                <CardDescription>
                  Information about your Counsel Connect account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>
                    Your account is secured with Google authentication, ensuring 
                    your data remains private and protected.
                  </p>
                  <p>
                    All your legal queries and preferences are stored securely 
                    and are never shared with third parties.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;
