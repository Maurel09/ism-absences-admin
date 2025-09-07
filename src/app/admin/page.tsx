'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { 
  Users, 
  BookOpen, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Plus, 
  Edit, 
  Trash2, 
  UserPlus, 
  GraduationCap,
  AlertCircle,
  Calendar,
  User,
  Paperclip,
  Download,
  File,
  Image,
  Video,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Logo } from '@/components/Logo';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  createdAt: string;
}

interface Course {
  id: string;
  name: string;
  code: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
}

interface Absence {
  id: string;
  studentId: string;
  courseId: string;
  status: string;
  date: string;
  student: {
    firstName: string;
    lastName: string;
  };
  course: {
    name: string;
    code: string;
  };
}

interface Justification {
  id: string;
  studentId: string;
  reason: string;
  status: string;
  adminNote?: string;
  createdAt: string;
  student: {
    firstName: string;
    lastName: string;
  };
}

// Pagination Component
function Pagination({ currentPage, totalPages, onPageChange }: { currentPage: number; totalPages: number; onPageChange: (page: number) => void }) {
  if (totalPages <= 1) return null;

  const pages = [];
  const maxVisiblePages = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
  
  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-between mt-6 px-4 py-3 bg-white border-t border-gray-200">
      <div className="flex items-center text-sm text-gray-700">
        <span>Page {currentPage} sur {totalPages}</span>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="h-8 w-8 p-0"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        {startPage > 1 && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(1)}
              className="h-8 w-8 p-0"
            >
              1
            </Button>
            {startPage > 2 && <span className="text-gray-500">...</span>}
          </>
        )}
        
        {pages.map((page) => (
          <Button
            key={page}
            variant={page === currentPage ? "default" : "outline"}
            size="sm"
            onClick={() => onPageChange(page)}
            className={`h-8 w-8 p-0 ${
              page === currentPage 
                ? 'bg-[#442A1B] text-white hover:bg-[#442A1B]/90' 
                : 'hover:bg-gray-50'
            }`}
          >
            {page}
          </Button>
        ))}
        
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="text-gray-500">...</span>}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(totalPages)}
              className="h-8 w-8 p-0"
            >
              {totalPages}
            </Button>
          </>
        )}
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="h-8 w-8 p-0"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [absences, setAbsences] = useState<Absence[]>([]);
  const [justifications, setJustifications] = useState<Justification[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'users' | 'courses' | 'absences' | 'justifications'>('dashboard');
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  
  // Dialog states
  const [showUserDialog, setShowUserDialog] = useState(false);
  const [showCourseDialog, setShowCourseDialog] = useState(false);
  const [showValidationDialog, setShowValidationDialog] = useState(false);
  const [selectedJustification, setSelectedJustification] = useState<Justification | null>(null);
  const [adminNote, setAdminNote] = useState('');
  
  // Form states
  const [userForm, setUserForm] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'STUDENT'
  });
  const [courseForm, setCourseForm] = useState({
    name: '',
    code: '',
    description: ''
  });
  
  const router = useRouter();

  // Pagination functions
  const getCurrentPageData = (data: any[]) => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return data.slice(startIndex, endIndex);
  };

  const getTotalPages = (data: any[]) => {
    return Math.ceil(data.length / itemsPerPage);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleTabChange = (tab: 'dashboard' | 'users' | 'courses' | 'absences' | 'justifications') => {
    setActiveTab(tab);
    setCurrentPage(1); // Reset to first page when changing tabs
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(userData);
    if (parsedUser.role !== 'ADMIN') {
      router.push('/login');
      return;
    }

    setUser(parsedUser);
    fetchData();
  }, [router]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      const [usersRes, coursesRes, absencesRes, justificationsRes] = await Promise.all([
        fetch('/api/users', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/courses', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/absences', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('/api/justifications', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const usersData = await usersRes.json();
      const coursesData = await coursesRes.json();
      const absencesData = await absencesRes.json();
      const justificationsData = await justificationsRes.json();

      if (usersData.success) setUsers(usersData.data);
      if (coursesData.success) setCourses(coursesData.data);
      if (absencesData.success) setAbsences(absencesData.data);
      if (justificationsData.success) setJustifications(justificationsData.data);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(userForm),
      });

      const data = await response.json();
      if (data.success) {
        setShowUserDialog(false);
        setUserForm({ email: '', password: '', firstName: '', lastName: '', role: 'STUDENT' });
        fetchData();
      } else {
        alert(data.error || 'Erreur lors de la création de l\'utilisateur');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la création de l\'utilisateur');
    }
  };

  const handleCreateCourse = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(courseForm),
      });

      const data = await response.json();
      if (data.success) {
        setShowCourseDialog(false);
        setCourseForm({ name: '', code: '', description: '' });
        fetchData();
      } else {
        alert(data.error || 'Erreur lors de la création du cours');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la création du cours');
    }
  };

  const handleValidateJustification = async (status: 'APPROVED' | 'REJECTED') => {
    if (!selectedJustification) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/justifications/${selectedJustification.id}/valider`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status, adminNote }),
      });

      const data = await response.json();
      if (data.success) {
        setShowValidationDialog(false);
        setSelectedJustification(null);
        setAdminNote('');
        fetchData();
      } else {
        alert(data.error || 'Erreur lors de la validation');
      }
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de la validation');
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      APPROVED: 'bg-[#D17E1F]/10 text-[#D17E1F]',
      REJECTED: 'bg-red-100 text-red-800',
      PRESENT: 'bg-[#D17E1F]/10 text-[#D17E1F]',
      ABSENT: 'bg-red-100 text-red-800',
      LATE: 'bg-orange-100 text-orange-800',
    };
    return variants[status as keyof typeof variants] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status: string) => {
    const texts = {
      PENDING: 'En attente',
      APPROVED: 'Approuvé',
      REJECTED: 'Rejeté',
      PRESENT: 'Présent',
      ABSENT: 'Absent',
      LATE: 'En retard',
    };
    return texts[status as keyof typeof texts] || status;
  };

  const getRoleBadge = (role: string) => {
    const variants = {
      ADMIN: 'bg-purple-100 text-purple-800',
      STUDENT: 'bg-[#442A1B]/10 text-[#442A1B]',
      GUARD: 'bg-[#D17E1F]/10 text-[#D17E1F]',
    };
    return variants[role as keyof typeof variants] || 'bg-gray-100 text-gray-800';
  };

  const getRoleText = (role: string) => {
    const texts = {
      ADMIN: 'Administrateur',
      STUDENT: 'Étudiant',
      GUARD: 'Vigile',
    };
    return texts[role as keyof typeof texts] || role;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#442A1B] to-[#D17E1F] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto"></div>
          <p className="mt-4 text-white">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#442A1B] to-[#D17E1F]">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#442A1B]/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Logo size="sm" showText={false} />
                <h1 className="text-xl font-bold bg-gradient-to-r from-[#442A1B] to-[#D17E1F] bg-clip-text text-transparent">
                  Dashboard Admin
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                Bonjour, {user?.firstName} {user?.lastName}
              </span>
            <Button
              variant="outline"
              className="border-[#442A1B] text-[#442A1B] hover:bg-[#442A1B] hover:text-white"
                onClick={() => {
                  localStorage.removeItem('token');
                  localStorage.removeItem('user');
                  router.push('/login');
                }}
            >
              Déconnexion
            </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="mb-8">
          <nav className="flex space-x-1 bg-white rounded-lg p-1 shadow-sm">
            {[
              { id: 'dashboard', label: 'Tableau de bord', icon: Calendar },
              { id: 'users', label: 'Utilisateurs', icon: Users },
              { id: 'courses', label: 'Cours', icon: BookOpen },
              { id: 'absences', label: 'Absences', icon: Clock },
              { id: 'justifications', label: 'Justifications', icon: AlertCircle },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#D17E1F] text-white'
                    : 'text-gray-600 hover:text-[#442A1B] hover:bg-[#D17E1F]/10'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
        {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Utilisateurs</p>
                      <p className="text-2xl font-bold text-gray-900">{users.length}</p>
                    </div>
                    <div className="w-12 h-12 bg-[#442A1B]/10 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-[#442A1B]" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Cours</p>
                      <p className="text-2xl font-bold text-gray-900">{courses.length}</p>
                    </div>
                    <div className="w-12 h-12 bg-[#D17E1F]/10 rounded-lg flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-[#D17E1F]" />
                    </div>
                  </div>
            </CardContent>
          </Card>

              <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Absences</p>
                      <p className="text-2xl font-bold text-gray-900">{absences.length}</p>
                    </div>
                    <div className="w-12 h-12 bg-[#442A1B]/10 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-[#442A1B]" />
                    </div>
              </div>
            </CardContent>
          </Card>

              <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">Justifications</p>
                      <p className="text-2xl font-bold text-gray-900">{justifications.filter(j => j.status === 'PENDING').length}</p>
                    </div>
                    <div className="w-12 h-12 bg-[#D17E1F]/10 rounded-lg flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-[#D17E1F]" />
                    </div>
              </div>
            </CardContent>
          </Card>
        </div>

            {/* Recent Justifications */}
            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  <span>Justifications en attente</span>
                </CardTitle>
            <CardDescription>
                  Justifications nécessitant une validation
            </CardDescription>
          </CardHeader>
          <CardContent>
                {justifications.filter(j => j.status === 'PENDING').length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    <CheckCircle className="w-12 h-12 mx-auto mb-4 text-[#D17E1F]" />
                    <p>Aucune justification en attente</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {justifications.filter(j => j.status === 'PENDING').slice(0, 5).map((justification) => (
                      <div key={justification.id} className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200">
                        <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 bg-[#442A1B]/10 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-[#442A1B]" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                        {justification.student.firstName} {justification.student.lastName}
                            </p>
                            <p className="text-sm text-gray-600">{justification.reason}</p>
                            <div className="flex items-center space-x-2 mt-1">
                            <p className="text-xs text-gray-500">
                        {new Date(justification.createdAt).toLocaleDateString('fr-FR')}
                            </p>
                              {justification.attachments && (
                                <div className="flex items-center space-x-1">
                                  <Paperclip className="w-3 h-3 text-gray-400" />
                                  <span className="text-xs text-gray-400">
                                    {JSON.parse(justification.attachments).length} fichier(s)
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          onClick={() => {
                            setSelectedJustification(justification);
                            setShowValidationDialog(true);
                          }}
                        >
                          Valider
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Gestion des utilisateurs</h2>
              <Button onClick={() => setShowUserDialog(true)} className="bg-[#442A1B] hover:bg-[#442A1B]/90">
                <UserPlus className="w-4 h-4 mr-2" />
                Ajouter un utilisateur
              </Button>
            </div>

            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Rôle</TableHead>
                      <TableHead>Date de création</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getCurrentPageData(users).map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">
                          {user.firstName} {user.lastName}
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge className={getRoleBadge(user.role)}>
                            {getRoleText(user.role)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(user.createdAt).toLocaleDateString('fr-FR')}
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <Pagination 
                  currentPage={currentPage} 
                  totalPages={getTotalPages(users)} 
                  onPageChange={handlePageChange} 
                />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Gestion des cours</h2>
              <Button onClick={() => setShowCourseDialog(true)} className="bg-[#D17E1F] hover:bg-[#D17E1F]/90">
                <Plus className="w-4 h-4 mr-2" />
                Ajouter un cours
              </Button>
            </div>

            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nom</TableHead>
                      <TableHead>Code</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getCurrentPageData(courses).map((course) => (
                      <TableRow key={course.id}>
                        <TableCell className="font-medium">{course.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{course.code}</Badge>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">{course.description}</TableCell>
                        <TableCell>
                          <Badge className={course.isActive ? 'bg-[#D17E1F]/10 text-[#D17E1F]' : 'bg-red-100 text-red-800'}>
                            {course.isActive ? 'Actif' : 'Inactif'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
            <Pagination 
              currentPage={currentPage} 
              totalPages={getTotalPages(courses)} 
              onPageChange={handlePageChange} 
            />
          </CardContent>
        </Card>
          </div>
        )}

        {/* Absences Tab */}
        {activeTab === 'absences' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Toutes les absences</h2>

            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Étudiant</TableHead>
                      <TableHead>Cours</TableHead>
                      <TableHead>Statut</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {getCurrentPageData(absences).map((absence) => (
                  <TableRow key={absence.id}>
                        <TableCell className="font-medium">
                      {absence.student.firstName} {absence.student.lastName}
                    </TableCell>
                        <TableCell>
                          <div>
                            {absence.course ? (
                              <>
                            <p className="font-medium">{absence.course.name}</p>
                            <p className="text-sm text-gray-500">{absence.course.code}</p>
                              </>
                            ) : (
                              <p className="text-sm text-gray-400 italic">Aucun cours associé</p>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(absence.status)}>
                            {getStatusText(absence.status)}
                          </Badge>
                        </TableCell>
                    <TableCell>
                      {new Date(absence.date).toLocaleDateString('fr-FR')}
                    </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <Pagination 
                  currentPage={currentPage} 
                  totalPages={getTotalPages(absences)} 
                  onPageChange={handlePageChange} 
                />
              </CardContent>
            </Card>
          </div>
        )}

        {/* Justifications Tab */}
        {activeTab === 'justifications' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Toutes les justifications</h2>

            <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Étudiant</TableHead>
                      <TableHead>Raison</TableHead>
                      <TableHead>Pièces jointes</TableHead>
                      <TableHead>Statut</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getCurrentPageData(justifications).map((justification) => (
                      <TableRow key={justification.id}>
                        <TableCell className="font-medium">
                          {justification.student.firstName} {justification.student.lastName}
                        </TableCell>
                        <TableCell className="max-w-xs truncate">{justification.reason}</TableCell>
                        <TableCell>
                          {justification.attachments ? (
                            <div className="flex items-center space-x-2">
                              <Paperclip className="w-4 h-4 text-gray-500" />
                              <span className="text-sm text-gray-600">
                                {JSON.parse(justification.attachments).length} fichier(s)
                              </span>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-400">Aucun</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusBadge(justification.status)}>
                            {getStatusText(justification.status)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(justification.createdAt).toLocaleDateString('fr-FR')}
                        </TableCell>
                    <TableCell>
                          {justification.status === 'PENDING' && (
                            <Button
                              size="sm"
                              onClick={() => {
                                setSelectedJustification(justification);
                                setShowValidationDialog(true);
                              }}
                            >
                              Valider
                            </Button>
                          )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Pagination 
              currentPage={currentPage} 
              totalPages={getTotalPages(justifications)} 
              onPageChange={handlePageChange} 
            />
          </CardContent>
        </Card>
      </div>
        )}
      </div>

      {/* User Creation Dialog */}
      <Dialog open={showUserDialog} onOpenChange={setShowUserDialog}>
        <DialogContent className="bg-white/95 backdrop-blur-md border-0 shadow-2xl max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="text-center pb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#442A1B] to-[#D17E1F] rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <DialogTitle className="text-xl font-bold bg-gradient-to-r from-[#442A1B] to-[#D17E1F] bg-clip-text text-transparent mb-2">
              Nouvel Utilisateur
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-sm">
              Créez un nouveau compte utilisateur
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-5 px-4">
            {/* Personal Information Section */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-1 h-5 bg-gradient-to-b from-[#442A1B] to-[#D17E1F] rounded-full"></div>
                <h3 className="text-base font-semibold text-gray-800">Informations personnelles</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Prénom
                  </Label>
                <Input
                  id="firstName"
                  value={userForm.firstName}
                  onChange={(e) => setUserForm({ ...userForm, firstName: e.target.value })}
                    className="h-10 border-gray-300 focus:border-[#442A1B] focus:ring-[#442A1B] rounded-lg shadow-sm transition-all duration-200"
                    placeholder="Entrez le prénom"
                />
              </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Nom de famille
                  </Label>
                <Input
                  id="lastName"
                  value={userForm.lastName}
                  onChange={(e) => setUserForm({ ...userForm, lastName: e.target.value })}
                    className="h-10 border-gray-300 focus:border-[#442A1B] focus:ring-[#442A1B] rounded-lg shadow-sm transition-all duration-200"
                    placeholder="Entrez le nom de famille"
                />
              </div>
            </div>
            </div>

            {/* Account Information Section */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-1 h-5 bg-gradient-to-b from-[#D17E1F] to-[#442A1B] rounded-full"></div>
                <h3 className="text-base font-semibold text-gray-800">Informations du compte</h3>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                    Adresse email
                  </Label>
              <Input
                id="email"
                type="email"
                value={userForm.email}
                onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                    className="h-10 border-gray-300 focus:border-[#442A1B] focus:ring-[#442A1B] rounded-lg shadow-sm transition-all duration-200"
                    placeholder="exemple@ism.sn"
              />
            </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Mot de passe
                  </Label>
              <Input
                id="password"
                type="password"
                value={userForm.password}
                onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                    className="h-10 border-gray-300 focus:border-[#442A1B] focus:ring-[#442A1B] rounded-lg shadow-sm transition-all duration-200"
                    placeholder="Mot de passe sécurisé"
              />
            </div>
                
                <div className="space-y-2">
                  <Label htmlFor="role" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    Rôle utilisateur
                  </Label>
              <Select value={userForm.role} onValueChange={(value) => setUserForm({ ...userForm, role: value })}>
                    <SelectTrigger className="h-10 border-gray-300 focus:border-[#442A1B] focus:ring-[#442A1B] rounded-lg shadow-sm transition-all duration-200 bg-white">
                      <SelectValue placeholder="Sélectionnez un rôle" />
                </SelectTrigger>
                    <SelectContent className="bg-white border border-gray-200 shadow-xl rounded-lg p-2 min-w-[200px]">
                      <SelectItem value="STUDENT" className="py-3 px-4 rounded-md hover:bg-[#442A1B]/5 focus:bg-[#442A1B]/5 cursor-pointer transition-colors duration-200">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#442A1B]/10 rounded-lg flex items-center justify-center">
                            <User className="w-4 h-4 text-[#442A1B]" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900">Étudiant</span>
                            <span className="text-xs text-gray-500">Accès aux cours et justifications</span>
                          </div>
                        </div>
                      </SelectItem>
                      <SelectItem value="GUARD" className="py-3 px-4 rounded-md hover:bg-[#D17E1F]/5 focus:bg-[#D17E1F]/5 cursor-pointer transition-colors duration-200">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#D17E1F]/10 rounded-lg flex items-center justify-center">
                            <svg className="w-4 h-4 text-[#D17E1F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900">Vigile</span>
                            <span className="text-xs text-gray-500">Pointage des étudiants</span>
                          </div>
                        </div>
                      </SelectItem>
                      <SelectItem value="ADMIN" className="py-3 px-4 rounded-md hover:bg-purple-50 focus:bg-purple-50 cursor-pointer transition-colors duration-200">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                            <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900">Administrateur</span>
                            <span className="text-xs text-gray-500">Accès complet au système</span>
                          </div>
                        </div>
                      </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
            </div>
          </div>
          
          <DialogFooter className="pt-4 border-t border-gray-200 mt-4">
            <div className="flex gap-3 w-full">
              <Button 
                variant="outline" 
                onClick={() => setShowUserDialog(false)}
                className="flex-1 h-10 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
              Annuler
            </Button>
              <Button 
                onClick={handleCreateUser} 
                className="flex-1 h-10 bg-gradient-to-r from-[#442A1B] to-[#D17E1F] hover:from-[#D17E1F] hover:to-[#442A1B] text-white font-semibold shadow-lg transition-all duration-300"
              >
                <UserPlus className="w-4 h-4 mr-2" />
                Créer l'utilisateur
            </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Course Creation Dialog */}
      <Dialog open={showCourseDialog} onOpenChange={setShowCourseDialog}>
        <DialogContent className="bg-white/95 backdrop-blur-md border-0 shadow-2xl max-w-2xl">
          <DialogHeader className="text-center pb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#D17E1F] to-[#442A1B] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-[#D17E1F] to-[#442A1B] bg-clip-text text-transparent">
              Nouveau Cours
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-base">
              Créez un nouveau cours avec les informations détaillées
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 px-2">
            {/* Course Basic Information */}
          <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-1 h-6 bg-gradient-to-b from-[#D17E1F] to-[#442A1B] rounded-full"></div>
                <h3 className="text-lg font-semibold text-gray-800">Informations de base</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="courseName" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Nom du cours
                  </Label>
              <Input
                id="courseName"
                value={courseForm.name}
                onChange={(e) => setCourseForm({ ...courseForm, name: e.target.value })}
                    className="h-12 border-gray-300 focus:border-[#D17E1F] focus:ring-[#D17E1F] rounded-lg shadow-sm transition-all duration-200"
                    placeholder="Ex: Développement Web"
              />
            </div>
                <div className="space-y-2">
                  <Label htmlFor="courseCode" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
                    </svg>
                    Code du cours
                  </Label>
              <Input
                id="courseCode"
                value={courseForm.code}
                onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })}
                    className="h-12 border-gray-300 focus:border-[#D17E1F] focus:ring-[#D17E1F] rounded-lg shadow-sm transition-all duration-200"
                    placeholder="Ex: DEV-WEB-001"
              />
            </div>
              </div>
            </div>

            {/* Course Description */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-1 h-6 bg-gradient-to-b from-[#442A1B] to-[#D17E1F] rounded-full"></div>
                <h3 className="text-lg font-semibold text-gray-800">Description détaillée</h3>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="courseDescription" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Description du cours
                </Label>
              <Textarea
                id="courseDescription"
                value={courseForm.description}
                onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                  className="min-h-[120px] border-gray-300 focus:border-[#D17E1F] focus:ring-[#D17E1F] rounded-lg shadow-sm transition-all duration-200 resize-none"
                  placeholder="Décrivez le contenu, les objectifs et les compétences acquises dans ce cours..."
              />
                <p className="text-xs text-gray-500 mt-1">
                  Décrivez brièvement le contenu et les objectifs du cours
                </p>
            </div>
          </div>

            {/* Course Preview */}
            {(courseForm.name || courseForm.code) && (
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-1 h-6 bg-gradient-to-b from-[#D17E1F] to-[#442A1B] rounded-full"></div>
                  <h3 className="text-lg font-semibold text-gray-800">Aperçu du cours</h3>
                </div>
                
                <div className="bg-gradient-to-r from-[#D17E1F]/5 to-[#442A1B]/5 border border-[#D17E1F]/20 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#D17E1F] to-[#442A1B] rounded-lg flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">
                        {courseForm.name || "Nom du cours"}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {courseForm.code || "CODE-001"}
                      </p>
                      {courseForm.description && (
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                          {courseForm.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-[#D17E1F] rounded-full"></div>
                      <span className="text-xs text-gray-500">Actif</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <DialogFooter className="pt-6 border-t border-gray-200">
            <div className="flex gap-3 w-full">
              <Button 
                variant="outline" 
                onClick={() => setShowCourseDialog(false)}
                className="flex-1 h-12 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
              Annuler
            </Button>
              <Button 
                onClick={handleCreateCourse} 
                className="flex-1 h-12 bg-gradient-to-r from-[#D17E1F] to-[#442A1B] hover:from-[#442A1B] hover:to-[#D17E1F] text-white font-semibold shadow-lg transition-all duration-300"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Créer le cours
            </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Justification Validation Dialog */}
      <Dialog open={showValidationDialog} onOpenChange={setShowValidationDialog}>
        <DialogContent className="bg-white/95 backdrop-blur-md border-0 shadow-2xl max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader className="text-center pb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#442A1B] to-[#D17E1F] rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <DialogTitle className="text-xl font-bold bg-gradient-to-r from-[#442A1B] to-[#D17E1F] bg-clip-text text-transparent">
              Validation de Justification
            </DialogTitle>
            <DialogDescription className="text-gray-600 text-sm">
              Examinez et validez la justification d'absence de l'étudiant
            </DialogDescription>
          </DialogHeader>
          
              {selectedJustification && (
            <div className="space-y-4 px-2">
              {/* Student Information */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-1 h-5 bg-gradient-to-b from-[#442A1B] to-[#D17E1F] rounded-full"></div>
                  <h3 className="text-base font-semibold text-gray-800">Informations de l'étudiant</h3>
                </div>
                
                <div className="bg-gradient-to-r from-[#442A1B]/5 to-[#D17E1F]/5 border border-[#442A1B]/20 rounded-lg p-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#442A1B] to-[#D17E1F] rounded-lg flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">
                    {selectedJustification.student.firstName} {selectedJustification.student.lastName}
                      </h4>
                      <p className="text-sm text-gray-600">Étudiant</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                      <span className="text-xs text-gray-500">En attente</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Justification Details */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-1 h-5 bg-gradient-to-b from-[#D17E1F] to-[#442A1B] rounded-full"></div>
                  <h3 className="text-base font-semibold text-gray-800">Justification</h3>
                </div>
                
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                  <p className="text-gray-800 leading-relaxed text-sm">
                    {selectedJustification.reason}
                  </p>
                </div>

                {/* Attachments Section */}
                {selectedJustification.attachments && (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Paperclip className="w-4 h-4 text-gray-600" />
                      <h4 className="text-sm font-semibold text-gray-700">Pièces jointes</h4>
                    </div>
                    <div className="space-y-2">
                      {JSON.parse(selectedJustification.attachments).map((file: any, index: number) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-white border border-gray-200 rounded-lg">
                          <div className="flex items-center space-x-3">
                            {file.type.startsWith('image/') ? (
                              <Image className="w-5 h-5 text-blue-500" />
                            ) : file.type.startsWith('video/') ? (
                              <Video className="w-5 h-5 text-purple-500" />
                            ) : (
                              <File className="w-5 h-5 text-gray-500" />
                            )}
            <div>
                              <p className="text-sm font-medium text-gray-900">{file.name}</p>
                              <p className="text-xs text-gray-500">{file.type}</p>
                            </div>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => window.open(`/api/files/${file.url.replace('/uploads/', '')}`, '_blank')}
                            className="flex items-center space-x-1"
                          >
                            <Download className="w-4 h-4" />
                            <span>Télécharger</span>
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Admin Note */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-1 h-5 bg-gradient-to-b from-[#442A1B] to-[#D17E1F] rounded-full"></div>
                  <h3 className="text-base font-semibold text-gray-800">Note administrative</h3>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="adminNote" className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Commentaire (optionnel)
                  </Label>
              <Textarea
                id="adminNote"
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
                    className="min-h-[80px] border-gray-300 focus:border-[#442A1B] focus:ring-[#442A1B] rounded-lg shadow-sm transition-all duration-200 resize-none"
                    placeholder="Ajoutez un commentaire pour l'étudiant..."
              />
                  <p className="text-xs text-gray-500 mt-1">
                    Ce commentaire sera visible par l'étudiant
                  </p>
            </div>
          </div>
            </div>
          )}
          
          <DialogFooter className="pt-4 border-t border-gray-200">
            <div className="flex gap-3 w-full">
              <Button 
                variant="outline" 
                onClick={() => setShowValidationDialog(false)}
                className="flex-1 h-10 border-gray-300 text-gray-700 hover:bg-gray-50"
              >
              Annuler
            </Button>
              <div className="flex gap-2 flex-1">
            <Button
                variant="outline"
                  className="flex-1 h-10 border-red-300 text-red-600 hover:bg-red-50 hover:border-red-400"
              onClick={() => handleValidateJustification('REJECTED')}
            >
                <XCircle className="w-4 h-4 mr-2" />
              Rejeter
            </Button>
            <Button
                  className="flex-1 h-10 bg-gradient-to-r from-[#D17E1F] to-[#442A1B] hover:from-[#442A1B] hover:to-[#D17E1F] text-white font-semibold shadow-lg transition-all duration-300"
              onClick={() => handleValidateJustification('APPROVED')}
            >
                <CheckCircle className="w-4 h-4 mr-2" />
              Approuver
            </Button>
              </div>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
