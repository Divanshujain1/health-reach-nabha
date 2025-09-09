import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Calendar, 
  Users, 
  FileText, 
  MapPin, 
  Phone, 
  Clock,
  Heart,
  Activity,
  Bell,
  Settings,
  LogOut,
  Plus,
  Stethoscope,
  Pill
} from "lucide-react";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [notifications] = useState([
    { id: 1, type: "appointment", message: "Upcoming appointment with Dr. Singh tomorrow at 2:00 PM", time: "2 hours ago" },
    { id: 2, type: "prescription", message: "New prescription ready for pickup at City Pharmacy", time: "1 day ago" },
    { id: 3, type: "reminder", message: "Time to take your evening medication", time: "3 hours ago" }
  ]);

  const upcomingAppointments = [
    { id: 1, doctor: "Dr. Rajesh Singh", specialty: "General Medicine", date: "Tomorrow", time: "2:00 PM", type: "Video Call" },
    { id: 2, doctor: "Dr. Priya Sharma", specialty: "Cardiology", date: "Jan 15", time: "10:30 AM", type: "In-person" }
  ];

  const quickActions = [
    { title: "Book Appointment", icon: Calendar, href: "/book-appointment", color: "bg-primary" },
    { title: "Find Doctors", icon: Users, href: "/doctors", color: "bg-secondary" },
    { title: "Prescriptions", icon: FileText, href: "/prescriptions", color: "bg-accent" },
    { title: "Find Pharmacy", icon: MapPin, href: "/pharmacy", color: "bg-primary" },
    { title: "Emergency Consult", icon: Phone, href: "/emergency", color: "bg-destructive" },
    { title: "Health Records", icon: Activity, href: "/health-records", color: "bg-secondary" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-gradient">TeleMed Nabha</span>
          </Link>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Here's your healthcare dashboard for today</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Actions */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plus className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
                <CardDescription>
                  Access your most used healthcare services
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {quickActions.map((action, index) => (
                    <Link key={index} to={action.href}>
                      <Card className="hover:shadow-md transition-medical medical-hover cursor-pointer">
                        <CardContent className="p-4 text-center">
                          <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mx-auto mb-3`}>
                            <action.icon className="h-6 w-6 text-white" />
                          </div>
                          <h3 className="font-medium text-sm">{action.title}</h3>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Appointments */}
            <Card className="shadow-medical">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5" />
                      Upcoming Appointments
                    </CardTitle>
                    <CardDescription>Your scheduled consultations</CardDescription>
                  </div>
                  <Link to="/book-appointment">
                    <Button size="sm">Book New</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingAppointments.map((appointment) => (
                    <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="bg-primary-light p-2 rounded-lg">
                          <Stethoscope className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{appointment.doctor}</h4>
                          <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{appointment.date} at {appointment.time}</span>
                          </div>
                        </div>
                      </div>
                      <Badge variant={appointment.type === "Video Call" ? "default" : "secondary"}>
                        {appointment.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Prescriptions */}
            <Card className="shadow-medical">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Pill className="h-5 w-5" />
                      Recent Prescriptions
                    </CardTitle>
                    <CardDescription>Your latest medical prescriptions</CardDescription>
                  </div>
                  <Link to="/prescriptions">
                    <Button variant="outline" size="sm">View All</Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { medicine: "Paracetamol 500mg", doctor: "Dr. Rajesh Singh", date: "Jan 10, 2024", status: "Active" },
                    { medicine: "Amoxicillin 250mg", doctor: "Dr. Priya Sharma", date: "Jan 8, 2024", status: "Completed" }
                  ].map((prescription, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{prescription.medicine}</h4>
                        <p className="text-sm text-muted-foreground">Prescribed by {prescription.doctor}</p>
                        <p className="text-sm text-muted-foreground">{prescription.date}</p>
                      </div>
                      <Badge variant={prescription.status === "Active" ? "default" : "secondary"}>
                        {prescription.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle>Your Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">{user?.name.charAt(0)}</span>
                  </div>
                  <h3 className="font-semibold">{user?.name}</h3>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                  <p className="text-sm text-muted-foreground">{user?.phone}</p>
                  <Button variant="outline" size="sm" className="mt-4">
                    Edit Profile
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Notifications */}
            <Card className="shadow-medical">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {notifications.slice(0, 3).map((notification) => (
                    <div key={notification.id} className="p-3 bg-muted rounded-lg">
                      <p className="text-sm font-medium">{notification.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="shadow-medical border-accent bg-accent-light/50">
              <CardHeader>
                <CardTitle className="text-accent flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Emergency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm mb-4">Need immediate medical assistance?</p>
                <Link to="/emergency">
                  <Button className="w-full bg-accent hover:bg-accent/90">
                    Emergency Consult
                  </Button>
                </Link>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  24/7 Available: 1800-XXX-XXXX
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;