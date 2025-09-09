import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Clock, 
  Calendar,
  Heart,
  ArrowLeft,
  Stethoscope,
  Brain,
  Eye,
  Baby
} from "lucide-react";

const Doctors = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [selectedAvailability, setSelectedAvailability] = useState("");

  const doctors = [
    {
      id: 1,
      name: "Dr. Rajesh Singh",
      specialty: "General Medicine",
      experience: 15,
      rating: 4.8,
      reviews: 324,
      location: "Nabha Civil Hospital",
      nextAvailable: "Today 2:00 PM",
      consultationFee: 300,
      languages: ["Hindi", "Punjabi", "English"],
      image: "/placeholder.svg",
      verified: true,
      online: true
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      specialty: "Cardiology",
      experience: 12,
      rating: 4.9,
      reviews: 156,
      location: "Heart Care Center, Nabha",
      nextAvailable: "Tomorrow 10:30 AM",
      consultationFee: 500,
      languages: ["Hindi", "English"],
      image: "/placeholder.svg",
      verified: true,
      online: false
    },
    {
      id: 3,
      name: "Dr. Manpreet Kaur",
      specialty: "Pediatrics",
      experience: 8,
      rating: 4.7,
      reviews: 89,
      location: "Children's Clinic, Nabha",
      nextAvailable: "Today 4:30 PM",
      consultationFee: 400,
      languages: ["Punjabi", "Hindi", "English"],
      image: "/placeholder.svg",
      verified: true,
      online: true
    },
    {
      id: 4,
      name: "Dr. Amarjit Singh",
      specialty: "Orthopedics",
      experience: 20,
      rating: 4.6,
      reviews: 245,
      location: "Bone & Joint Clinic",
      nextAvailable: "Jan 15 9:00 AM",
      consultationFee: 600,
      languages: ["Punjabi", "Hindi"],
      image: "/placeholder.svg",
      verified: true,
      online: false
    },
    {
      id: 5,
      name: "Dr. Simran Dhillon",
      specialty: "Dermatology",
      experience: 6,
      rating: 4.5,
      reviews: 67,
      location: "Skin Care Center, Nabha",
      nextAvailable: "Today 6:00 PM",
      consultationFee: 450,
      languages: ["Hindi", "Punjabi", "English"],
      image: "/placeholder.svg",
      verified: true,
      online: true
    },
    {
      id: 6,
      name: "Dr. Hardeep Singh",
      specialty: "Neurology",
      experience: 18,
      rating: 4.8,
      reviews: 178,
      location: "Neuro Care Hospital",
      nextAvailable: "Tomorrow 11:00 AM",
      consultationFee: 700,
      languages: ["Hindi", "Punjabi"],
      image: "/placeholder.svg",
      verified: true,
      online: false
    }
  ];

  const specialties = [
    "General Medicine",
    "Cardiology", 
    "Pediatrics",
    "Orthopedics",
    "Dermatology",
    "Neurology",
    "Gynecology",
    "Psychiatry"
  ];

  const getSpecialtyIcon = (specialty: string) => {
    switch (specialty) {
      case "Cardiology": return Heart;
      case "Pediatrics": return Baby;
      case "Neurology": return Brain;
      case "Dermatology": return Eye;
      default: return Stethoscope;
    }
  };

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = !selectedSpecialty || doctor.specialty === selectedSpecialty;
    const matchesAvailability = !selectedAvailability || 
                              (selectedAvailability === "online" && doctor.online) ||
                              (selectedAvailability === "today" && doctor.nextAvailable.includes("Today"));
    
    return matchesSearch && matchesSpecialty && matchesAvailability;
  });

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
          <h1 className="text-3xl font-bold mb-2">Find Doctors</h1>
          <p className="text-muted-foreground">
            Connect with qualified healthcare professionals in Nabha
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="shadow-medical mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Search & Filter Doctors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search doctors or specialties..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Specialty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Specialties</SelectItem>
                  {specialties.map(specialty => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedAvailability} onValueChange={setSelectedAvailability}>
                <SelectTrigger>
                  <SelectValue placeholder="Availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Availability</SelectItem>
                  <SelectItem value="online">Online Now</SelectItem>
                  <SelectItem value="today">Available Today</SelectItem>
                </SelectContent>
              </Select>

              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery("");
                  setSelectedSpecialty("");
                  setSelectedAvailability("");
                }}
              >
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} 
            {(selectedSpecialty || selectedAvailability || searchQuery) && ' matching your criteria'}
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => {
            const SpecialtyIcon = getSpecialtyIcon(doctor.specialty);
            
            return (
              <Card key={doctor.id} className="shadow-medical transition-medical medical-hover">
                <CardContent className="p-6">
                  {/* Doctor Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center">
                        <SpecialtyIcon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{doctor.name}</h3>
                        <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {doctor.verified && (
                        <Badge variant="secondary" className="text-xs">Verified</Badge>
                      )}
                      {doctor.online && (
                        <Badge className="bg-secondary text-secondary-foreground text-xs">Online</Badge>
                      )}
                    </div>
                  </div>

                  {/* Rating and Experience */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{doctor.rating}</span>
                      <span className="text-sm text-muted-foreground">({doctor.reviews} reviews)</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{doctor.experience} years exp.</span>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{doctor.location}</span>
                  </div>

                  {/* Next Available */}
                  <div className="flex items-center gap-2 mb-3">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Next available: {doctor.nextAvailable}</span>
                  </div>

                  {/* Languages */}
                  <div className="mb-4">
                    <p className="text-xs text-muted-foreground mb-2">Languages:</p>
                    <div className="flex gap-1 flex-wrap">
                      {doctor.languages.map(lang => (
                        <Badge key={lang} variant="outline" className="text-xs">{lang}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Fee and Actions */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-primary">₹{doctor.consultationFee}</span>
                      <span className="text-sm text-muted-foreground ml-1">consultation</span>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/doctor/${doctor.id}`}>
                        <Button variant="outline" size="sm">View Profile</Button>
                      </Link>
                      <Link to={`/book-appointment/${doctor.id}`}>
                        <Button size="sm">
                          <Calendar className="h-4 w-4 mr-1" />
                          Book Now
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* No Results */}
        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <Stethoscope className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No doctors found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or browse all available doctors
            </p>
            <Button 
              onClick={() => {
                setSearchQuery("");
                setSelectedSpecialty("");
                setSelectedAvailability("");
              }}
            >
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Doctors;