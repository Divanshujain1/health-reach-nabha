import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Star, 
  MapPin, 
  Clock, 
  Calendar, 
  Heart, 
  ArrowLeft,
  Stethoscope,
  Award,
  Users,
  ThumbsUp,
  MessageCircle,
  Share2
} from "lucide-react";

const DoctorDetails = () => {
  const { id } = useParams();
  
  // Mock doctor data - in real app, fetch based on id
  const doctor = {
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
    verified: true,
    online: true,
    about: "Dr. Rajesh Singh is a highly experienced General Medicine practitioner with over 15 years of dedicated service to rural communities. He specializes in preventive healthcare, chronic disease management, and emergency medicine. Dr. Singh is known for his compassionate approach and ability to communicate effectively with patients in their preferred language.",
    education: [
      "MBBS - Government Medical College, Patiala (2008)",
      "MD General Medicine - PGIMER, Chandigarh (2012)",
      "Certificate in Rural Healthcare - AIIMS Delhi (2013)"
    ],
    specializations: [
      "Diabetes Management",
      "Hypertension Treatment", 
      "Respiratory Disorders",
      "Preventive Healthcare",
      "Emergency Medicine"
    ],
    consultationTypes: [
      { type: "Video Consultation", duration: "15-30 mins", fee: 300 },
      { type: "In-Person Visit", duration: "20-40 mins", fee: 400 },
      { type: "Emergency Consult", duration: "10-15 mins", fee: 500 }
    ],
    availableSlots: [
      { date: "Today", slots: ["2:00 PM", "3:30 PM", "5:00 PM"] },
      { date: "Tomorrow", slots: ["9:00 AM", "10:30 AM", "2:00 PM", "4:30 PM"] },
      { date: "Jan 15", slots: ["9:00 AM", "11:00 AM", "3:00 PM"] }
    ],
    achievements: [
      "Best Rural Healthcare Provider 2023",
      "Excellence in Patient Care Award 2022", 
      "Community Service Recognition 2021"
    ]
  };

  const reviews = [
    {
      id: 1,
      patientName: "Sukhdev Singh",
      rating: 5,
      date: "2 days ago",
      comment: "Dr. Singh is very knowledgeable and patient. He explained my condition clearly in Punjabi and provided excellent treatment advice.",
      helpful: 12
    },
    {
      id: 2,
      patientName: "Paramjit Kaur", 
      rating: 5,
      date: "1 week ago",
      comment: "Excellent doctor! Very caring and professional. The online consultation was smooth and he provided detailed prescription.",
      helpful: 8
    },
    {
      id: 3,
      patientName: "Ravi Kumar",
      rating: 4,
      date: "2 weeks ago", 
      comment: "Good experience overall. Doctor was on time and diagnosis was accurate. Would recommend for general health issues.",
      helpful: 5
    }
  ];

  const [selectedConsultationType, setSelectedConsultationType] = useState(doctor.consultationTypes[0]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/doctors">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Doctors
              </Button>
            </Link>
            <Link to="/" className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-gradient">TeleMed Nabha</span>
            </Link>
          </div>
          <Button variant="ghost" size="sm">
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Doctor Header */}
            <Card className="shadow-medical mb-8">
              <CardContent className="p-8">
                <div className="flex items-start gap-6">
                  <div className="w-24 h-24 bg-primary-light rounded-full flex items-center justify-center">
                    <Stethoscope className="h-12 w-12 text-primary" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h1 className="text-3xl font-bold mb-2">{doctor.name}</h1>
                        <p className="text-xl text-muted-foreground mb-2">{doctor.specialty}</p>
                        <p className="text-muted-foreground">{doctor.location}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {doctor.verified && (
                          <Badge className="bg-secondary text-secondary-foreground">
                            <Award className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                        {doctor.online && (
                          <Badge className="bg-primary">
                            Online Now
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 mb-4">
                      <div className="flex items-center gap-2">
                        <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{doctor.rating}</span>
                        <span className="text-muted-foreground">({doctor.reviews} reviews)</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-muted-foreground" />
                        <span>{doctor.experience} years experience</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                        <span>Next available: {doctor.nextAvailable}</span>
                      </div>
                    </div>

                    <div className="flex gap-2 flex-wrap">
                      {doctor.languages.map(lang => (
                        <Badge key={lang} variant="outline">{lang}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tabs Content */}
            <Tabs defaultValue="about" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="specializations">Specializations</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
                <TabsTrigger value="achievements">Achievements</TabsTrigger>
              </TabsList>

              <TabsContent value="about">
                <Card className="shadow-medical">
                  <CardHeader>
                    <CardTitle>About Dr. {doctor.name.split(' ')[1]}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6">{doctor.about}</p>
                    
                    <h4 className="font-semibold mb-4">Education & Qualifications</h4>
                    <div className="space-y-3">
                      {doctor.education.map((edu, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-primary rounded-full" />
                          <span>{edu}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="specializations">
                <Card className="shadow-medical">
                  <CardHeader>
                    <CardTitle>Areas of Specialization</CardTitle>
                    <CardDescription>
                      Medical conditions and treatments Dr. {doctor.name.split(' ')[1]} specializes in
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {doctor.specializations.map((spec, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                          <div className="w-2 h-2 bg-secondary rounded-full" />
                          <span className="font-medium">{spec}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews">
                <Card className="shadow-medical">
                  <CardHeader>
                    <CardTitle>Patient Reviews</CardTitle>
                    <CardDescription>
                      What patients are saying about Dr. {doctor.name.split(' ')[1]}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {/* Rating Summary */}
                    <div className="flex items-center gap-8 mb-8 p-6 bg-muted rounded-lg">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-primary mb-2">{doctor.rating}</div>
                        <div className="flex items-center gap-1 justify-center mb-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className={`h-4 w-4 ${star <= Math.floor(doctor.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <div className="text-sm text-muted-foreground">{doctor.reviews} reviews</div>
                      </div>
                      
                      <div className="flex-1">
                        {[5, 4, 3, 2, 1].map((stars) => (
                          <div key={stars} className="flex items-center gap-3 mb-2">
                            <span className="text-sm w-8">{stars}★</span>
                            <Progress value={stars === 5 ? 75 : stars === 4 ? 20 : 5} className="flex-1" />
                            <span className="text-sm text-muted-foreground w-12">
                              {stars === 5 ? '243' : stars === 4 ? '65' : stars === 3 ? '12' : stars === 2 ? '3' : '1'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Individual Reviews */}
                    <div className="space-y-6">
                      {reviews.map((review) => (
                        <div key={review.id} className="border-b pb-6">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <div className="flex items-center gap-3 mb-2">
                                <span className="font-medium">{review.patientName}</span>
                                <div className="flex items-center">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <Star key={star} className={`h-4 w-4 ${star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                                  ))}
                                </div>
                              </div>
                              <p className="text-muted-foreground mb-3">{review.comment}</p>
                            </div>
                            <span className="text-sm text-muted-foreground">{review.date}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <Button variant="ghost" size="sm" className="text-muted-foreground">
                              <ThumbsUp className="h-4 w-4 mr-1" />
                              Helpful ({review.helpful})
                            </Button>
                            <Button variant="ghost" size="sm" className="text-muted-foreground">
                              <MessageCircle className="h-4 w-4 mr-1" />
                              Reply
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="achievements">
                <Card className="shadow-medical">
                  <CardHeader>
                    <CardTitle>Awards & Recognition</CardTitle>
                    <CardDescription>
                      Dr. {doctor.name.split(' ')[1]}'s professional achievements and honors
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {doctor.achievements.map((achievement, index) => (
                        <div key={index} className="flex items-center gap-4 p-4 border rounded-lg">
                          <div className="w-12 h-12 bg-accent-light rounded-full flex items-center justify-center">
                            <Award className="h-6 w-6 text-accent" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{achievement}</h4>
                            <p className="text-sm text-muted-foreground">Professional Excellence</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar - Booking */}
          <div className="space-y-6">
            {/* Consultation Types */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle>Book Consultation</CardTitle>
                <CardDescription>Choose your preferred consultation type</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {doctor.consultationTypes.map((type, index) => (
                  <div 
                    key={index} 
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedConsultationType.type === type.type ? 'border-primary bg-primary-light' : 'hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedConsultationType(type)}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{type.type}</h4>
                        <p className="text-sm text-muted-foreground">{type.duration}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-primary">₹{type.fee}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Available Slots */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle>Available Slots</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {doctor.availableSlots.map((day, index) => (
                    <div key={index}>
                      <h4 className="font-medium mb-2">{day.date}</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {day.slots.map((slot, slotIndex) => (
                          <Button key={slotIndex} variant="outline" size="sm" className="text-xs">
                            {slot}
                          </Button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                
                <Link to={`/book-appointment/${doctor.id}`} className="block mt-6">
                  <Button className="w-full medical-gradient">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Appointment
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quick Contact */}
            <Card className="shadow-medical border-secondary bg-secondary-light/50">
              <CardHeader>
                <CardTitle className="text-secondary">Quick Contact</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Need immediate assistance or have questions?
                </p>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full border-secondary text-secondary" size="sm">
                    Call Clinic
                  </Button>
                  <Button variant="outline" className="w-full border-secondary text-secondary" size="sm">
                    Send Message
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;