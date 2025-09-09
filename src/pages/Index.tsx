import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Activity, 
  Heart, 
  Shield, 
  MapPin, 
  Clock, 
  Users, 
  Stethoscope,
  Phone,
  Pill,
  FileText,
  Star,
  CheckCircle
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-gradient">TeleMed Nabha</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/register">
              <Button className="medical-gradient">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-primary-light text-primary border-0">
            Healthcare for Rural Nabha
          </Badge>
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Quality Healthcare
            <br />
            <span className="text-accent">At Your Doorstep</span>
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Connect with qualified doctors, book appointments, get prescriptions, 
            and access nearby pharmacies - all from the comfort of your home in rural Nabha.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                Book Consultation Now
              </Button>
            </Link>
            <Link to="/emergency">
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Phone className="mr-2 h-5 w-5" />
                Emergency Consult
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose TeleMed Nabha?</h2>
            <p className="text-xl text-muted-foreground">
              Bridging the healthcare gap in rural communities
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Stethoscope,
                title: "Expert Doctors",
                description: "Connect with certified healthcare professionals specializing in rural healthcare needs"
              },
              {
                icon: Clock,
                title: "24/7 Availability",
                description: "Round-the-clock medical consultations for urgent healthcare needs"
              },
              {
                icon: MapPin,
                title: "Local Pharmacy Network",
                description: "Find and order medicines from verified pharmacies near you in Nabha"
              },
              {
                icon: FileText,
                title: "Digital Prescriptions",
                description: "Secure, digital prescriptions that you can use at any pharmacy"
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description: "Your health data is encrypted and completely confidential"
              },
              {
                icon: Heart,
                title: "Affordable Care",
                description: "Quality healthcare at prices rural families can afford"
              }
            ].map((feature, index) => (
              <Card key={index} className="card-gradient shadow-medical transition-medical medical-hover">
                <CardContent className="p-6 text-center">
                  <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { number: "500+", label: "Patients Served" },
              { number: "50+", label: "Qualified Doctors" },
              { number: "25+", label: "Partner Pharmacies" },
              { number: "24/7", label: "Support Available" }
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl font-bold text-accent mb-2">{stat.number}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Unique for Rural Healthcare</h2>
            <p className="text-xl text-muted-foreground">
              Features designed specifically for rural communities
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {[
                {
                  icon: Users,
                  title: "Multilingual Support",
                  description: "Consultations available in Punjabi, Hindi, and English for better communication"
                },
                {
                  icon: Pill,
                  title: "Medicine Reminder System",
                  description: "Never miss your medication with our smart reminder system via SMS"
                },
                {
                  icon: Activity,
                  title: "Health Record Management",
                  description: "Digital health records that travel with you, accessible anytime"
                },
                {
                  icon: Star,
                  title: "Family Health Plans",
                  description: "Special packages for entire families in rural areas"
                }
              ].map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="bg-primary-light p-3 rounded-lg">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="relative">
              <Card className="card-gradient shadow-medical">
                <CardContent className="p-8">
                  <div className="text-center space-y-4">
                    <Heart className="h-16 w-16 text-primary mx-auto" />
                    <h3 className="text-2xl font-bold">Start Your Healthcare Journey</h3>
                    <p className="text-muted-foreground">Join thousands of satisfied patients in rural Nabha</p>
                    <Link to="/register">
                      <Button size="lg" className="medical-gradient w-full">
                        Register Now - It's Free
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold">TeleMed Nabha</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Bringing quality healthcare to rural communities in Nabha and surrounding areas.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>Online Consultations</div>
                <div>Prescription Management</div>
                <div>Pharmacy Network</div>
                <div>Emergency Care</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>Help Center</div>
                <div>Contact Us</div>
                <div>Privacy Policy</div>
                <div>Terms of Service</div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Emergency</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>24/7 Helpline: 1800-XXX-XXXX</div>
                <div>Emergency Consult</div>
                <div>Ambulance Service</div>
              </div>
            </div>
          </div>
          
          <div className="border-t mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 TeleMed Nabha. All rights reserved. Serving rural healthcare with compassion.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;