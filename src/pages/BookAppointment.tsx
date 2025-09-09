import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { 
  Calendar, 
  Clock, 
  ArrowLeft, 
  Heart, 
  User,
  Phone,
  Mail,
  FileText,
  CreditCard,
  CheckCircle,
  Stethoscope
} from "lucide-react";

const BookAppointment = () => {
  const { doctorId } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    consultationType: "",
    selectedDate: "",
    selectedTime: "",
    patientName: "",
    patientAge: "",
    patientGender: "",
    phoneNumber: "",
    email: "",
    symptoms: "",
    medicalHistory: "",
    urgency: "routine",
    agreeTerms: false
  });

  // Mock doctor data
  const doctor = {
    name: "Dr. Rajesh Singh",
    specialty: "General Medicine",
    consultationTypes: [
      { type: "Video Consultation", duration: "15-30 mins", fee: 300 },
      { type: "In-Person Visit", duration: "20-40 mins", fee: 400 },
      { type: "Phone Consultation", duration: "10-20 mins", fee: 200 }
    ],
    availableSlots: {
      "2024-01-12": ["10:00 AM", "11:30 AM", "2:00 PM", "3:30 PM", "5:00 PM"],
      "2024-01-13": ["9:00 AM", "10:30 AM", "2:00 PM", "4:30 PM"],
      "2024-01-14": ["9:00 AM", "11:00 AM", "3:00 PM", "4:00 PM"]
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    toast({
      title: "Appointment Booked Successfully!",
      description: `Your appointment with ${doctor.name} has been confirmed for ${formData.selectedDate} at ${formData.selectedTime}.`,
    });
    navigate("/dashboard");
  };

  const getSelectedConsultationType = () => {
    return doctor.consultationTypes.find(type => type.type === formData.consultationType);
  };

  const getTotalFee = () => {
    const consultation = getSelectedConsultationType();
    const consultationFee = consultation?.fee || 0;
    const platformFee = 50;
    const taxes = Math.round((consultationFee + platformFee) * 0.18);
    return consultationFee + platformFee + taxes;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to={doctorId ? `/doctor/${doctorId}` : "/doctors"}>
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
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4 mb-6">
            {[1, 2, 3, 4].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                  stepNumber <= step ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                  {stepNumber < step ? <CheckCircle className="h-5 w-5" /> : stepNumber}
                </div>
                {stepNumber < 4 && (
                  <div className={`w-16 h-1 mx-2 ${
                    stepNumber < step ? 'bg-primary' : 'bg-muted'
                  }`} />
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-2">Book Appointment</h1>
            <p className="text-muted-foreground">
              Step {step} of 4: {
                step === 1 ? 'Select Consultation Type' :
                step === 2 ? 'Choose Date & Time' :
                step === 3 ? 'Patient Information' :
                'Review & Payment'
              }
            </p>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Step 1: Consultation Type */}
          {step === 1 && (
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Stethoscope className="h-5 w-5" />
                  Select Consultation Type
                </CardTitle>
                <CardDescription>
                  Choose how you'd like to consult with {doctor.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup 
                  value={formData.consultationType} 
                  onValueChange={(value) => handleInputChange("consultationType", value)}
                  className="space-y-4"
                >
                  {doctor.consultationTypes.map((type, index) => (
                    <div key={index} className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50">
                      <RadioGroupItem value={type.type} id={type.type} />
                      <div className="flex-1">
                        <Label htmlFor={type.type} className="font-medium cursor-pointer">
                          {type.type}
                        </Label>
                        <p className="text-sm text-muted-foreground">{type.duration}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-bold text-primary">₹{type.fee}</span>
                      </div>
                    </div>
                  ))}
                </RadioGroup>
                
                <div className="mt-6 flex justify-end">
                  <Button 
                    onClick={handleNext} 
                    disabled={!formData.consultationType}
                    className="medical-gradient"
                  >
                    Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Select Date & Time
                </CardTitle>
                <CardDescription>
                  Choose your preferred appointment slot
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Date Selection */}
                  <div>
                    <Label className="text-base font-medium mb-3 block">Select Date</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {Object.keys(doctor.availableSlots).map((date) => (
                        <Button
                          key={date}
                          variant={formData.selectedDate === date ? "default" : "outline"}
                          onClick={() => handleInputChange("selectedDate", date)}
                          className="text-sm"
                        >
                          {new Date(date).toLocaleDateString('en-IN', { 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Time Selection */}
                  {formData.selectedDate && (
                    <div>
                      <Label className="text-base font-medium mb-3 block">Select Time</Label>
                      <div className="grid grid-cols-3 gap-3">
                        {doctor.availableSlots[formData.selectedDate]?.map((time) => (
                          <Button
                            key={time}
                            variant={formData.selectedTime === time ? "default" : "outline"}
                            onClick={() => handleInputChange("selectedTime", time)}
                            className="text-sm"
                          >
                            {time}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="mt-6 flex justify-between">
                  <Button variant="outline" onClick={handleBack}>
                    Back
                  </Button>
                  <Button 
                    onClick={handleNext} 
                    disabled={!formData.selectedDate || !formData.selectedTime}
                    className="medical-gradient"
                  >
                    Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Patient Information */}
          {step === 3 && (
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Patient Information
                </CardTitle>
                <CardDescription>
                  Please provide patient details for the consultation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="patientName">Full Name *</Label>
                      <Input
                        id="patientName"
                        value={formData.patientName}
                        onChange={(e) => handleInputChange("patientName", e.target.value)}
                        placeholder="Enter patient name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="patientAge">Age *</Label>
                      <Input
                        id="patientAge"
                        type="number"
                        value={formData.patientAge}
                        onChange={(e) => handleInputChange("patientAge", e.target.value)}
                        placeholder="Enter age"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-medium mb-3 block">Gender *</Label>
                    <RadioGroup 
                      value={formData.patientGender} 
                      onValueChange={(value) => handleInputChange("patientGender", value)}
                      className="flex space-x-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="male" id="male" />
                        <Label htmlFor="male">Male</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="female" id="female" />
                        <Label htmlFor="female">Female</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="other" id="other" />
                        <Label htmlFor="other">Other</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phoneNumber">Phone Number *</Label>
                      <Input
                        id="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                        placeholder="+91-XXXXX-XXXXX"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="symptoms">Current Symptoms/Concerns *</Label>
                    <Textarea
                      id="symptoms"
                      value={formData.symptoms}
                      onChange={(e) => handleInputChange("symptoms", e.target.value)}
                      placeholder="Please describe your symptoms or health concerns..."
                      className="min-h-[100px]"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="medicalHistory">Medical History (Optional)</Label>
                    <Textarea
                      id="medicalHistory"
                      value={formData.medicalHistory}
                      onChange={(e) => handleInputChange("medicalHistory", e.target.value)}
                      placeholder="Any relevant medical history, medications, allergies..."
                      className="min-h-[80px]"
                    />
                  </div>

                  <div>
                    <Label className="text-base font-medium mb-3 block">Urgency Level</Label>
                    <RadioGroup 
                      value={formData.urgency} 
                      onValueChange={(value) => handleInputChange("urgency", value)}
                      className="space-y-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="routine" id="routine" />
                        <Label htmlFor="routine">Routine (Non-urgent)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="urgent" id="urgent" />
                        <Label htmlFor="urgent">Urgent (Within 24 hours)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="emergency" id="emergency" />
                        <Label htmlFor="emergency">Emergency (Immediate attention needed)</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
                
                <div className="mt-6 flex justify-between">
                  <Button variant="outline" onClick={handleBack}>
                    Back
                  </Button>
                  <Button 
                    onClick={handleNext} 
                    disabled={!formData.patientName || !formData.patientAge || !formData.patientGender || !formData.phoneNumber || !formData.symptoms}
                    className="medical-gradient"
                  >
                    Continue
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 4: Review & Payment */}
          {step === 4 && (
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Review & Payment
                </CardTitle>
                <CardDescription>
                  Review your appointment details and confirm booking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Appointment Summary */}
                  <div className="p-4 bg-muted rounded-lg">
                    <h4 className="font-semibold mb-3">Appointment Summary</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Doctor:</span>
                        <span className="font-medium">{doctor.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Consultation Type:</span>
                        <span className="font-medium">{formData.consultationType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Date & Time:</span>
                        <span className="font-medium">
                          {new Date(formData.selectedDate).toLocaleDateString('en-IN', { 
                            weekday: 'long',
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })} at {formData.selectedTime}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Patient:</span>
                        <span className="font-medium">{formData.patientName}</span>
                      </div>
                    </div>
                  </div>

                  {/* Cost Breakdown */}
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-3">Cost Breakdown</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Consultation Fee:</span>
                        <span>₹{getSelectedConsultationType()?.fee}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Platform Fee:</span>
                        <span>₹50</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Taxes (18%):</span>
                        <span>₹{Math.round((getSelectedConsultationType()?.fee + 50) * 0.18)}</span>
                      </div>
                      <div className="border-t pt-2 flex justify-between font-semibold text-lg">
                        <span>Total Amount:</span>
                        <span className="text-primary">₹{getTotalFee()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Terms Agreement */}
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="terms"
                      checked={formData.agreeTerms}
                      onCheckedChange={(checked) => handleInputChange("agreeTerms", checked)}
                    />
                    <Label htmlFor="terms" className="text-sm leading-relaxed">
                      I agree to the terms and conditions, privacy policy, and consent to the telemedicine consultation. 
                      I understand that this is a remote consultation and may have limitations compared to in-person visits.
                    </Label>
                  </div>
                </div>
                
                <div className="mt-6 flex justify-between">
                  <Button variant="outline" onClick={handleBack}>
                    Back
                  </Button>
                  <Button 
                    onClick={handleSubmit}
                    disabled={!formData.agreeTerms}
                    className="medical-gradient"
                  >
                    Confirm & Pay ₹{getTotalFee()}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;