import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  MapPin, 
  Phone, 
  Clock, 
  Star,
  Heart,
  ArrowLeft,
  Navigation,
  ShoppingCart,
  Pill,
  CheckCircle,
  AlertCircle,
  Truck
} from "lucide-react";

const Pharmacy = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArea, setSelectedArea] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [userLocation] = useState({ lat: 30.3630, lng: 76.1950 }); // Nabha coordinates

  const pharmacies = [
    {
      id: 1,
      name: "City Medical Store",
      address: "Main Bazaar, Nabha, Punjab 147201",
      phone: "+91-98765-43210",
      rating: 4.8,
      reviews: 156,
      distance: 0.5,
      openHours: "8:00 AM - 10:00 PM",
      services: ["24/7", "Home Delivery", "Digital Prescription", "Insurance"],
      availability: "Open Now",
      deliveryTime: "30-45 mins",
      deliveryFee: 25,
      medicines: {
        available: 350,
        total: 400
      },
      verified: true,
      image: "/placeholder.svg"
    },
    {
      id: 2,
      name: "Apollo Pharmacy",
      address: "GT Road, Near Bus Stand, Nabha",
      phone: "+91-98876-54321",
      rating: 4.6,
      reviews: 89,
      distance: 1.2,
      openHours: "9:00 AM - 9:00 PM",
      services: ["Home Delivery", "Digital Prescription", "Health Checkup"],
      availability: "Open Now",
      deliveryTime: "45-60 mins",
      deliveryFee: 30,
      medicines: {
        available: 280,
        total: 350
      },
      verified: true,
      image: "/placeholder.svg"
    },
    {
      id: 3,
      name: "Sharma Medical Hall",
      address: "Hospital Road, Nabha",
      phone: "+91-99140-12345",
      rating: 4.4,
      reviews: 67,
      distance: 0.8,
      openHours: "7:00 AM - 11:00 PM",
      services: ["24/7", "Digital Prescription", "Emergency"],
      availability: "Open Now",
      deliveryTime: "20-30 mins",
      deliveryFee: 20,
      medicines: {
        available: 420,
        total: 450
      },
      verified: true,
      image: "/placeholder.svg"
    },
    {
      id: 4,
      name: "New Life Pharmacy",
      address: "Civil Lines, Nabha",
      phone: "+91-98145-67890",
      rating: 4.3,
      reviews: 45,
      distance: 1.5,
      openHours: "8:00 AM - 8:00 PM",
      services: ["Home Delivery", "Ayurvedic Medicines"],
      availability: "Closes Soon",
      deliveryTime: "60-90 mins",
      deliveryFee: 40,
      medicines: {
        available: 180,
        total: 200
      },
      verified: false,
      image: "/placeholder.svg"
    },
    {
      id: 5,
      name: "MedPlus Pharmacy", 
      address: "Market Road, Nabha",
      phone: "+91-97800-11223",
      rating: 4.7,
      reviews: 123,
      distance: 2.1,
      openHours: "24 Hours",
      services: ["24/7", "Home Delivery", "Digital Prescription", "Lab Tests"],
      availability: "Open 24/7",
      deliveryTime: "40-50 mins",
      deliveryFee: 35,
      medicines: {
        available: 500,
        total: 550
      },
      verified: true,
      image: "/placeholder.svg"
    }
  ];

  const areas = [
    "Main Bazaar", "GT Road", "Hospital Road", "Civil Lines", "Market Road", 
    "Railway Station Road", "Bus Stand Area", "New Colony"
  ];

  const services = [
    "24/7 Service", "Home Delivery", "Digital Prescription", "Insurance Accepted",
    "Ayurvedic Medicines", "Lab Tests", "Health Checkup", "Emergency Service"
  ];

  const filteredPharmacies = pharmacies.filter(pharmacy => {
    const matchesSearch = pharmacy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         pharmacy.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesArea = !selectedArea || pharmacy.address.includes(selectedArea);
    const matchesService = !selectedService || pharmacy.services.some(service => 
      service.toLowerCase().includes(selectedService.toLowerCase())
    );
    
    return matchesSearch && matchesArea && matchesService;
  });

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "Open Now":
      case "Open 24/7":
        return "bg-secondary text-secondary-foreground";
      case "Closes Soon":
        return "bg-accent text-accent-foreground";
      case "Closed":
        return "bg-destructive text-destructive-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <Link to="/" className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-gradient">TeleMed Nabha</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Nearby Pharmacies</h1>
          <p className="text-muted-foreground">
            Find verified pharmacies in Nabha with medicine availability and delivery options
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search and Filters */}
            <Card className="shadow-medical mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Find Pharmacies
                </CardTitle>
                <CardDescription>
                  Search by name, location, or services in Nabha
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search pharmacies..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  
                  <Select value={selectedArea} onValueChange={setSelectedArea}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Area" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Areas</SelectItem>
                      {areas.map(area => (
                        <SelectItem key={area} value={area}>
                          {area}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={selectedService} onValueChange={setSelectedService}>
                    <SelectTrigger>
                      <SelectValue placeholder="Services" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All Services</SelectItem>
                      {services.map(service => (
                        <SelectItem key={service} value={service.toLowerCase()}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedArea("");
                      setSelectedService("");
                    }}
                  >
                    Clear
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Results Count */}
            <div className="mb-6">
              <p className="text-muted-foreground">
                Found {filteredPharmacies.length} pharmacy{filteredPharmacies.length !== 1 ? 'ies' : ''} near you
              </p>
            </div>

            {/* Pharmacies List */}
            <div className="space-y-4">
              {filteredPharmacies.map((pharmacy) => (
                <Card key={pharmacy.id} className="shadow-medical">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 bg-primary-light rounded-lg flex items-center justify-center">
                          <Pill className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold flex items-center gap-2">
                            {pharmacy.name}
                            {pharmacy.verified && (
                              <CheckCircle className="h-5 w-5 text-secondary" />
                            )}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <MapPin className="h-4 w-4 text-muted-foreground" />
                            <span className="text-muted-foreground">{pharmacy.address}</span>
                          </div>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="font-medium">{pharmacy.rating}</span>
                              <span className="text-sm text-muted-foreground">({pharmacy.reviews})</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Navigation className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{pharmacy.distance} km away</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge className={getAvailabilityColor(pharmacy.availability)}>
                        {pharmacy.availability}
                      </Badge>
                    </div>

                    {/* Services */}
                    <div className="mb-4">
                      <div className="flex gap-2 flex-wrap">
                        {pharmacy.services.map(service => (
                          <Badge key={service} variant="outline" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Medicine Availability */}
                    <div className="mb-4 p-3 bg-muted rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-sm">Medicine Availability</span>
                        <span className="text-sm text-primary">
                          {pharmacy.medicines.available}/{pharmacy.medicines.total} in stock
                        </span>
                      </div>
                      <div className="w-full bg-background rounded-full h-2">
                        <div 
                          className="bg-secondary h-2 rounded-full" 
                          style={{
                            width: `${(pharmacy.medicines.available / pharmacy.medicines.total) * 100}%`
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Contact and Delivery Info */}
                    <div className="grid md:grid-cols-3 gap-4 mb-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span>{pharmacy.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{pharmacy.openHours}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Truck className="h-4 w-4 text-muted-foreground" />
                        <span>Delivery: {pharmacy.deliveryTime}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                      <div>
                        {pharmacy.services.includes("Home Delivery") && (
                          <p className="text-sm text-muted-foreground">
                            Delivery fee: ₹{pharmacy.deliveryFee}
                          </p>
                        )}
                      </div>
                      <div className="flex gap-3">
                        <Button variant="outline" size="sm">
                          <Phone className="h-4 w-4 mr-1" />
                          Call
                        </Button>
                        <Button variant="outline" size="sm">
                          <Navigation className="h-4 w-4 mr-1" />
                          Directions
                        </Button>
                        <Button size="sm" className="medical-gradient">
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Order Online
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* No Results */}
            {filteredPharmacies.length === 0 && (
              <div className="text-center py-12">
                <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No pharmacies found</h3>
                <p className="text-muted-foreground mb-4">
                  No pharmacies match your current search criteria
                </p>
                <Button onClick={() => {
                  setSearchQuery("");
                  setSelectedArea("");
                  setSelectedService("");
                }}>
                  Show All Pharmacies
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/prescriptions">
                  <Button variant="outline" className="w-full justify-start">
                    <Pill className="h-4 w-4 mr-2" />
                    My Prescriptions
                  </Button>
                </Link>
                <Button variant="outline" className="w-full justify-start">
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Upload Prescription
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  Emergency Medicine
                </Button>
              </CardContent>
            </Card>

            {/* Popular Medicines */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle>Popular Medicines</CardTitle>
                <CardDescription>
                  Commonly ordered medicines in Nabha
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    "Paracetamol 500mg",
                    "Amoxicillin 250mg", 
                    "Cetirizine 10mg",
                    "Omeprazole 20mg",
                    "Vitamin D3"
                  ].map((medicine, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span>{medicine}</span>
                      <Button size="sm" variant="ghost" className="text-xs">
                        Order
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="shadow-medical border-accent bg-accent-light/50">
              <CardHeader>
                <CardTitle className="text-accent">Emergency Medicine</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Need urgent medication? Contact our 24/7 emergency pharmacy service.
                </p>
                <Button className="w-full bg-accent hover:bg-accent/90">
                  <Phone className="h-4 w-4 mr-2" />
                  Emergency Hotline
                </Button>
                <p className="text-xs text-center mt-2 text-muted-foreground">
                  Available 24/7: 1800-MED-HELP
                </p>
              </CardContent>
            </Card>

            {/* Health Tip */}
            <Card className="shadow-medical border-secondary bg-secondary-light/50">
              <CardHeader>
                <CardTitle className="text-secondary">Health Tip</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Always check expiry dates before purchasing medicines and store them in cool, dry places.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pharmacy;