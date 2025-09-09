import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Calendar,
  Heart,
  ArrowLeft,
  Pill,
  Clock,
  User,
  MapPin,
  Share2,
  Bell
} from "lucide-react";

const Prescriptions = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("all");

  const prescriptions = [
    {
      id: 1,
      prescriptionNumber: "RX001234",
      doctor: "Dr. Rajesh Singh",
      doctorSpecialty: "General Medicine",
      date: "2024-01-10",
      status: "Active",
      validUntil: "2024-02-10",
      medicines: [
        { name: "Paracetamol 500mg", dosage: "1 tablet twice daily", duration: "5 days", instructions: "After meals" },
        { name: "Amoxicillin 250mg", dosage: "1 capsule thrice daily", duration: "7 days", instructions: "Before meals" },
        { name: "Cetirizine 10mg", dosage: "1 tablet once daily", duration: "3 days", instructions: "Before sleep" }
      ],
      diagnosis: "Upper respiratory tract infection",
      notes: "Complete the full course of antibiotics. Return if symptoms worsen.",
      followUp: "2024-01-17"
    },
    {
      id: 2,
      prescriptionNumber: "RX001235",
      doctor: "Dr. Priya Sharma",
      doctorSpecialty: "Cardiology",
      date: "2024-01-08",
      status: "Completed",
      validUntil: "2024-02-08",
      medicines: [
        { name: "Metoprolol 25mg", dosage: "1 tablet twice daily", duration: "30 days", instructions: "Morning and evening" },
        { name: "Aspirin 75mg", dosage: "1 tablet once daily", duration: "30 days", instructions: "After breakfast" }
      ],
      diagnosis: "Hypertension management",
      notes: "Regular BP monitoring required. Lifestyle modifications recommended.",
      followUp: "2024-02-08"
    },
    {
      id: 3,
      prescriptionNumber: "RX001236",
      doctor: "Dr. Manpreet Kaur",
      doctorSpecialty: "Pediatrics",
      date: "2024-01-05",
      status: "Expired",
      validUntil: "2024-01-15",
      medicines: [
        { name: "Ibuprofen Syrup", dosage: "5ml thrice daily", duration: "3 days", instructions: "For fever only" },
        { name: "ORS Sachet", dosage: "1 sachet in 200ml water", duration: "As needed", instructions: "For dehydration" }
      ],
      diagnosis: "Viral fever",
      notes: "Child showed good recovery. Maintain hydration.",
      followUp: null
    }
  ];

  const upcomingReminders = [
    { medicine: "Metoprolol 25mg", time: "8:00 AM", nextDose: "Tomorrow" },
    { medicine: "Aspirin 75mg", time: "9:00 AM", nextDose: "Tomorrow" },
    { medicine: "Vitamin D3", time: "7:00 PM", nextDose: "Today" }
  ];

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const matchesSearch = prescription.prescriptionNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         prescription.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         prescription.diagnosis.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !selectedStatus || prescription.status.toLowerCase() === selectedStatus.toLowerCase();
    const matchesPeriod = selectedPeriod === "all" || 
                         (selectedPeriod === "recent" && new Date(prescription.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)) ||
                         (selectedPeriod === "active" && prescription.status === "Active");
    
    return matchesSearch && matchesStatus && matchesPeriod;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-secondary text-secondary-foreground";
      case "Completed": return "bg-primary text-primary-foreground";
      case "Expired": return "bg-destructive text-destructive-foreground";
      default: return "bg-muted text-muted-foreground";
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
          <h1 className="text-3xl font-bold mb-2">My Prescriptions</h1>
          <p className="text-muted-foreground">
            View and manage your digital prescriptions and medication reminders
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="prescriptions" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="prescriptions">All Prescriptions</TabsTrigger>
                <TabsTrigger value="reminders">Medicine Reminders</TabsTrigger>
              </TabsList>

              <TabsContent value="prescriptions" className="space-y-6">
                {/* Search and Filters */}
                <Card className="shadow-medical">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Filter className="h-5 w-5" />
                      Search & Filter
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-4 gap-4">
                      <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Search prescriptions..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                      
                      <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                        <SelectTrigger>
                          <SelectValue placeholder="Status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">All Status</SelectItem>
                          <SelectItem value="active">Active</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                          <SelectItem value="expired">Expired</SelectItem>
                        </SelectContent>
                      </Select>

                      <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                        <SelectTrigger>
                          <SelectValue placeholder="Period" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Time</SelectItem>
                          <SelectItem value="recent">Last 30 Days</SelectItem>
                          <SelectItem value="active">Active Only</SelectItem>
                        </SelectContent>
                      </Select>

                      <Button 
                        variant="outline" 
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedStatus("");
                          setSelectedPeriod("all");
                        }}
                      >
                        Clear
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Prescriptions List */}
                <div className="space-y-4">
                  {filteredPrescriptions.map((prescription) => (
                    <Card key={prescription.id} className="shadow-medical">
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="flex items-center gap-2 text-lg">
                              <Pill className="h-5 w-5" />
                              {prescription.prescriptionNumber}
                            </CardTitle>
                            <CardDescription className="mt-2">
                              <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1">
                                  <User className="h-4 w-4" />
                                  {prescription.doctor}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-4 w-4" />
                                  {new Date(prescription.date).toLocaleDateString()}
                                </span>
                              </div>
                            </CardDescription>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(prescription.status)}>
                              {prescription.status}
                            </Badge>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Share2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {/* Diagnosis */}
                          <div className="p-3 bg-muted rounded-lg">
                            <h4 className="font-medium text-sm mb-1">Diagnosis:</h4>
                            <p className="text-sm">{prescription.diagnosis}</p>
                          </div>

                          {/* Medicines */}
                          <div>
                            <h4 className="font-medium text-sm mb-3">Prescribed Medicines:</h4>
                            <div className="grid md:grid-cols-2 gap-3">
                              {prescription.medicines.map((medicine, index) => (
                                <div key={index} className="border rounded-lg p-3">
                                  <h5 className="font-medium text-sm">{medicine.name}</h5>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {medicine.dosage} for {medicine.duration}
                                  </p>
                                  <p className="text-xs text-primary mt-1">
                                    {medicine.instructions}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Notes & Follow-up */}
                          <div className="grid md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-medium text-sm mb-2">Doctor's Notes:</h4>
                              <p className="text-sm text-muted-foreground">{prescription.notes}</p>
                            </div>
                            {prescription.followUp && (
                              <div>
                                <h4 className="font-medium text-sm mb-2">Follow-up Date:</h4>
                                <p className="text-sm text-primary">
                                  {new Date(prescription.followUp).toLocaleDateString()}
                                </p>
                              </div>
                            )}
                          </div>

                          {/* Valid Until */}
                          <div className="flex items-center justify-between pt-3 border-t">
                            <span className="text-sm text-muted-foreground">
                              Valid until: {new Date(prescription.validUntil).toLocaleDateString()}
                            </span>
                            <div className="flex gap-2">
                              <Link to="/pharmacy">
                                <Button size="sm" variant="outline">
                                  <MapPin className="h-4 w-4 mr-1" />
                                  Find Pharmacy
                                </Button>
                              </Link>
                              <Button size="sm">
                                <Download className="h-4 w-4 mr-1" />
                                Download PDF
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* No Results */}
                {filteredPrescriptions.length === 0 && (
                  <div className="text-center py-12">
                    <Pill className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No prescriptions found</h3>
                    <p className="text-muted-foreground mb-4">
                      No prescriptions match your current search criteria
                    </p>
                    <Button onClick={() => {
                      setSearchQuery("");
                      setSelectedStatus("");
                      setSelectedPeriod("all");
                    }}>
                      Clear Filters
                    </Button>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="reminders" className="space-y-6">
                <Card className="shadow-medical">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      Medicine Reminders
                    </CardTitle>
                    <CardDescription>
                      Never miss your medication with smart reminders
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {upcomingReminders.map((reminder, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center">
                              <Pill className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                              <h4 className="font-medium">{reminder.medicine}</h4>
                              <p className="text-sm text-muted-foreground">
                                Next dose: {reminder.nextDose} at {reminder.time}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              Skip
                            </Button>
                            <Button size="sm">
                              Mark Taken
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6">
                      <Button variant="outline" className="w-full">
                        <Bell className="h-4 w-4 mr-2" />
                        Set New Reminder
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/doctors">
                  <Button variant="outline" className="w-full justify-start">
                    <User className="h-4 w-4 mr-2" />
                    Consult Doctor
                  </Button>
                </Link>
                <Link to="/pharmacy">
                  <Button variant="outline" className="w-full justify-start">
                    <MapPin className="h-4 w-4 mr-2" />
                    Find Pharmacy
                  </Button>
                </Link>
                <Button variant="outline" className="w-full justify-start">
                  <Bell className="h-4 w-4 mr-2" />
                  Medicine Reminder
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-sm">
                    <p className="font-medium">New prescription added</p>
                    <p className="text-muted-foreground text-xs">2 hours ago</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Medication reminder set</p>
                    <p className="text-muted-foreground text-xs">Yesterday</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">Prescription downloaded</p>
                    <p className="text-muted-foreground text-xs">2 days ago</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Health Tip */}
            <Card className="shadow-medical border-secondary bg-secondary-light/50">
              <CardHeader>
                <CardTitle className="text-secondary">Health Tip</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Always complete the full course of antibiotics, even if you feel better before finishing them.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prescriptions;