import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";
import { 
  Phone, 
  Video, 
  MessageCircle,
  Heart,
  ArrowLeft,
  Clock,
  AlertTriangle,
  Stethoscope,
  User,
  Star,
  CheckCircle,
  Zap,
  Activity
} from "lucide-react";

const EmergencyConsult = () => {
  const [emergencyType, setEmergencyType] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [urgencyLevel, setUrgencyLevel] = useState("");
  const [consultType, setConsultType] = useState("");
  const [isConnecting, setIsConnecting] = useState(false);
  const { toast } = useToast();

  const emergencyDoctors = [
    {
      id: 1,
      name: "Dr. Arvind Kumar",
      specialty: "Emergency Medicine",
      experience: 18,
      rating: 4.9,
      reviews: 234,
      status: "Available Now",
      responseTime: "< 2 minutes",
      languages: ["Hindi", "Punjabi", "English"],
      consultationFee: 500
    },
    {
      id: 2,
      name: "Dr. Sunita Sharma", 
      specialty: "General Medicine",
      experience: 12,
      rating: 4.8,
      reviews: 167,
      status: "Available Now",
      responseTime: "< 3 minutes",
      languages: ["Hindi", "English"],
      consultationFee: 400
    },
    {
      id: 3,
      name: "Dr. Rajesh Singh",
      specialty: "Cardiology",
      experience: 15,
      rating: 4.7,
      reviews: 89,
      status: "Busy - Available in 5 mins",
      responseTime: "< 5 minutes", 
      languages: ["Hindi", "Punjabi"],
      consultationFee: 600
    }
  ];

  const emergencyTypes = [
    { id: "chest-pain", label: "Chest Pain", severity: "critical", color: "text-red-600" },
    { id: "breathing", label: "Breathing Difficulty", severity: "critical", color: "text-red-600" },
    { id: "fever", label: "High Fever", severity: "urgent", color: "text-orange-600" },
    { id: "injury", label: "Injury/Accident", severity: "urgent", color: "text-orange-600" },
    { id: "pain", label: "Severe Pain", severity: "urgent", color: "text-orange-600" },
    { id: "mental", label: "Mental Health Crisis", severity: "urgent", color: "text-orange-600" },
    { id: "medication", label: "Medication Emergency", severity: "moderate", color: "text-yellow-600" },
    { id: "other", label: "Other Emergency", severity: "moderate", color: "text-yellow-600" }
  ];

  const handleEmergencyConnect = () => {
    if (!emergencyType || !urgencyLevel || !consultType) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields to connect with a doctor.",
        variant: "destructive"
      });
      return;
    }

    setIsConnecting(true);
    
    // Simulate connection
    setTimeout(() => {
      setIsConnecting(false);
      toast({
        title: "Connected Successfully!",
        description: "You are now connected with an emergency doctor. Please describe your situation clearly.",
      });
    }, 3000);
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
          <Badge variant="destructive" className="flex items-center gap-1">
            <Zap className="h-3 w-3" />
            Emergency Mode
          </Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Emergency Alert */}
        <Alert className="mb-8 border-destructive bg-destructive/10">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="font-medium">
            <strong>Medical Emergency:</strong> If this is a life-threatening emergency, please call 108 (Ambulance) immediately. 
            This service is for urgent medical consultations and advice.
          </AlertDescription>
        </Alert>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Emergency Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-medical mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <Activity className="h-6 w-6" />
                  Emergency Medical Consultation
                </CardTitle>
                <CardDescription>
                  Connect with qualified emergency doctors available 24/7 for urgent medical situations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Emergency Type Selection */}
                <div>
                  <Label className="text-base font-medium mb-4 block">
                    What type of emergency is this? *
                  </Label>
                  <div className="grid md:grid-cols-2 gap-3">
                    {emergencyTypes.map((type) => (
                      <div 
                        key={type.id}
                        className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                          emergencyType === type.id 
                            ? 'border-destructive bg-destructive/10' 
                            : 'hover:border-destructive/50'
                        }`}
                        onClick={() => setEmergencyType(type.id)}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{type.label}</span>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${type.color} border-current`}
                          >
                            {type.severity}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Symptoms Description */}
                <div>
                  <Label htmlFor="symptoms" className="text-base font-medium mb-2 block">
                    Describe your symptoms in detail *
                  </Label>
                  <Textarea
                    id="symptoms"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="Please describe what you're experiencing, when it started, severity level, and any other relevant details..."
                    className="min-h-[120px]"
                  />
                </div>

                {/* Urgency Level */}
                <div>
                  <Label className="text-base font-medium mb-4 block">
                    How urgent is this situation? *
                  </Label>
                  <RadioGroup 
                    value={urgencyLevel} 
                    onValueChange={setUrgencyLevel}
                    className="space-y-3"
                  >
                    <div className="flex items-center space-x-3 p-3 border rounded-lg">
                      <RadioGroupItem value="critical" id="critical" />
                      <Label htmlFor="critical" className="cursor-pointer">
                        <div>
                          <span className="font-medium text-red-600">Critical</span>
                          <p className="text-sm text-muted-foreground">
                            Life-threatening, need immediate attention
                          </p>
                        </div>
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 border rounded-lg">
                      <RadioGroupItem value="urgent" id="urgent" />
                      <Label htmlFor="urgent" className="cursor-pointer">
                        <div>
                          <span className="font-medium text-orange-600">Urgent</span>
                          <p className="text-sm text-muted-foreground">
                            Serious condition, need quick medical advice
                          </p>
                        </div>
                      </Label>
                    </div>
                    
                    <div className="flex items-center space-x-3 p-3 border rounded-lg">
                      <RadioGroupItem value="moderate" id="moderate" />
                      <Label htmlFor="moderate" className="cursor-pointer">
                        <div>
                          <span className="font-medium text-yellow-600">Moderate</span>
                          <p className="text-sm text-muted-foreground">
                            Concerning symptoms, need medical consultation
                          </p>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Consultation Type */}
                <div>
                  <Label className="text-base font-medium mb-4 block">
                    Preferred consultation method *
                  </Label>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div 
                      className={`p-4 border rounded-lg cursor-pointer text-center transition-colors ${
                        consultType === "video" 
                          ? 'border-primary bg-primary/10' 
                          : 'hover:border-primary/50'
                      }`}
                      onClick={() => setConsultType("video")}
                    >
                      <Video className="h-8 w-8 mx-auto mb-2 text-primary" />
                      <h4 className="font-medium">Video Call</h4>
                      <p className="text-xs text-muted-foreground">Best for visual assessment</p>
                    </div>
                    
                    <div 
                      className={`p-4 border rounded-lg cursor-pointer text-center transition-colors ${
                        consultType === "audio" 
                          ? 'border-primary bg-primary/10' 
                          : 'hover:border-primary/50'
                      }`}
                      onClick={() => setConsultType("audio")}
                    >
                      <Phone className="h-8 w-8 mx-auto mb-2 text-primary" />
                      <h4 className="font-medium">Audio Call</h4>
                      <p className="text-xs text-muted-foreground">Quick voice consultation</p>
                    </div>
                    
                    <div 
                      className={`p-4 border rounded-lg cursor-pointer text-center transition-colors ${
                        consultType === "chat" 
                          ? 'border-primary bg-primary/10' 
                          : 'hover:border-primary/50'
                      }`}
                      onClick={() => setConsultType("chat")}
                    >
                      <MessageCircle className="h-8 w-8 mx-auto mb-2 text-primary" />
                      <h4 className="font-medium">Chat</h4>
                      <p className="text-xs text-muted-foreground">Text-based consultation</p>
                    </div>
                  </div>
                </div>

                {/* Connect Button */}
                <Button 
                  onClick={handleEmergencyConnect}
                  disabled={isConnecting}
                  className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground text-lg py-6"
                >
                  {isConnecting ? (
                    <>
                      <Clock className="mr-2 h-5 w-5 animate-spin" />
                      Connecting to Emergency Doctor...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-5 w-5" />
                      Connect to Emergency Doctor Now
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Available Emergency Doctors */}
          <div className="space-y-6">
            {/* Emergency Hotlines */}
            <Card className="shadow-medical border-destructive">
              <CardHeader>
                <CardTitle className="text-destructive flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Emergency Hotlines
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Ambulance:</span>
                  <Button size="sm" className="bg-destructive hover:bg-destructive/90">
                    <Phone className="h-3 w-3 mr-1" />
                    108
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Police:</span>
                  <Button size="sm" variant="outline">
                    <Phone className="h-3 w-3 mr-1" />
                    100
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Fire Service:</span>
                  <Button size="sm" variant="outline">
                    <Phone className="h-3 w-3 mr-1" />
                    101
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Available Emergency Doctors */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5" />
                  Available Emergency Doctors
                </CardTitle>
                <CardDescription>
                  Doctors available for immediate consultation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {emergencyDoctors.map((doctor) => (
                  <div key={doctor.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium">{doctor.name}</h4>
                        <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                      </div>
                      <Badge 
                        variant={doctor.status.includes("Available Now") ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {doctor.status.includes("Available Now") ? (
                          <>
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Available
                          </>
                        ) : (
                          <>
                            <Clock className="h-3 w-3 mr-1" />
                            Busy
                          </>
                        )}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{doctor.rating}</span>
                      </div>
                      <span>{doctor.experience} years</span>
                      <span>{doctor.responseTime}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary">
                        ₹{doctor.consultationFee}
                      </span>
                      <Button size="sm" variant="outline" className="text-xs">
                        Select Doctor
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card className="shadow-medical border-secondary bg-secondary-light/50">
              <CardHeader>
                <CardTitle className="text-secondary">Instructions</CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-2">
                <p>• Stay calm and provide accurate information</p>
                <p>• Have your medical history ready if possible</p>
                <p>• List current medications you're taking</p>
                <p>• Be in a quiet place for the consultation</p>
                <p>• Follow doctor's instructions carefully</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyConsult;