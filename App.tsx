import React, { useState, useEffect } from 'react';
import { Page, Course, Instructor, User, Enrollment } from './types';
import { courses as initialCourses, instructors as initialInstructors, users as allUsers, enrollments as initialEnrollments } from './data';
import { Header, Footer } from './components';
import {
  HomePage,
  CoursesPage,
  CourseDetailPage,
  AboutPage,
  BecomeTeacherPage,
  ContactPage,
  LoginPage,
  DashboardPage,
  CertificatePage,
  AdminPage,
} from './pages';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [certificateDetails, setCertificateDetails] = useState<{ course: Course; user: User; enrollment: Enrollment } | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(initialEnrollments);
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [instructors, setInstructors] = useState<Instructor[]>(initialInstructors);
  const [users, setUsers] = useState<User[]>(allUsers);
  const [loggedInUser, setLoggedInUser] = useState<User | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  const handleLogin = (email: string, password: string): boolean => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        setLoggedInUser(user);
        if (user.role === 'admin') {
            navigateTo('Admin');
        } else {
            navigateTo('Dashboard');
        }
        return true;
    }
    return false;
  };
  
  const handleLogout = () => {
      setLoggedInUser(null);
      navigateTo('Home');
  };

  const handleViewCourse = (course: Course) => {
    setSelectedCourse(course);
    navigateTo('CourseDetail');
  };

  const handleViewCertificate = (course: Course, user: User, enrollment: Enrollment) => {
    setCertificateDetails({ course, user, enrollment });
    navigateTo('Certificate');
  };

  const handleEnroll = (course: Course) => {
    if (!loggedInUser) {
        alert("Please log in to enroll in a course.");
        navigateTo('Login');
        return;
    }
    const isEnrolled = enrollments.some(e => e.user_id === loggedInUser.id && e.course_id === course.id);
    if (!isEnrolled) {
      const newEnrollment: Enrollment = {
        id: enrollments.length + 1,
        user_id: loggedInUser.id,
        course_id: course.id,
        status: 'active',
      };
      setEnrollments(prev => [...prev, newEnrollment]);
      alert(`Successfully enrolled in "${course.title}"! You will be redirected to your dashboard.`);
      navigateTo('Dashboard');
    } else {
      alert('You are already enrolled in this course.');
      navigateTo('Dashboard');
    }
  };

  const handleAddCourse = (course: Omit<Course, 'id' | 'rating' | 'reviewCount'>) => {
    setCourses(prev => [...prev, { ...course, id: Date.now(), rating: 0, reviewCount: 0 }]);
  };
  const handleUpdateCourse = (updatedCourse: Course) => {
      setCourses(prev => prev.map(c => c.id === updatedCourse.id ? updatedCourse : c));
  };
  const handleDeleteCourse = (courseId: number) => {
      setCourses(prev => prev.filter(c => c.id !== courseId));
  };

  const handleAddInstructor = (instructor: Omit<Instructor, 'id'>) => {
       setInstructors(prev => [...prev, { ...instructor, id: Date.now() }]);
  };
  const handleUpdateInstructor = (updatedInstructor: Instructor) => {
       setInstructors(prev => prev.map(i => i.id === updatedInstructor.id ? updatedInstructor : i));
  };
  const handleDeleteInstructor = (instructorId: number) => {
      setInstructors(prev => prev.filter(i => i.id !== instructorId));
  };


  const renderPage = () => {
    const userEnrollments = loggedInUser ? enrollments.filter(e => e.user_id === loggedInUser.id) : [];

    switch (currentPage) {
      case 'Home':
        return <HomePage navigateTo={navigateTo} onViewCourse={handleViewCourse} courses={courses} />;
      case 'Courses':
        return <CoursesPage onViewCourse={handleViewCourse} courses={courses} />;
      case 'CourseDetail':
        if (!selectedCourse) {
            return <HomePage navigateTo={navigateTo} onViewCourse={handleViewCourse} courses={courses} />;
        }
        const instructor = instructors.find(inst => inst.id === selectedCourse.teacher_id);
        const instructorForPage = instructor || { 
            id: -1, 
            name: 'Instructor Not Available', 
            bio: 'This instructor is no longer part of our academy.', 
            experience: 'N/A', 
            image: `https://ui-avatars.com/api/?name=N/A&background=ecfdf5&color=14b8a6` 
        };
        return <CourseDetailPage 
                course={selectedCourse} 
                instructor={instructorForPage} 
                onViewCourse={handleViewCourse} 
                onEnroll={handleEnroll} 
                allCourses={courses}
              />;
      case 'About':
        return <AboutPage navigateTo={navigateTo} instructors={instructors} />;
      case 'BecomeTeacher':
        return <BecomeTeacherPage />;
      case 'Contact':
        return <ContactPage />;
      case 'Login':
        return <LoginPage navigateTo={navigateTo} onLogin={handleLogin} />;
      case 'Dashboard':
        if (!loggedInUser) return <LoginPage navigateTo={navigateTo} onLogin={handleLogin} />;
        return <DashboardPage user={loggedInUser} onViewCertificate={handleViewCertificate} userEnrollments={userEnrollments} allCourses={courses}/>;
      case 'Certificate':
        if (!loggedInUser || !certificateDetails) return <LoginPage navigateTo={navigateTo} onLogin={handleLogin} />;
        return <CertificatePage {...certificateDetails} instructors={instructors} />;
      case 'Admin':
        if (loggedInUser?.role !== 'admin') return <LoginPage navigateTo={navigateTo} onLogin={handleLogin} />;
        return <AdminPage 
            courses={courses}
            instructors={instructors}
            users={users}
            enrollments={enrollments}
            onAddCourse={handleAddCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
            onAddInstructor={handleAddInstructor}
            onUpdateInstructor={handleUpdateInstructor}
            onDeleteInstructor={handleDeleteInstructor}
        />;
      default:
        return <HomePage navigateTo={navigateTo} onViewCourse={handleViewCourse} courses={courses} />;
    }
  };
  
  const isAdminPage = currentPage === 'Admin';
  const isLoginPage = currentPage === 'Login';

  return (
    <div className="bg-light-gray text-secondary font-sans">
       {!isAdminPage && !isLoginPage && <Header navigateTo={navigateTo} currentPage={currentPage} onViewCourse={handleViewCourse} allCourses={courses} loggedInUser={loggedInUser} onLogout={handleLogout} />}
      <main className={!isAdminPage && !isLoginPage ? 'pt-20' : ''}>
        {renderPage()}
      </main>
      {!isAdminPage && !isLoginPage && <Footer navigateTo={navigateTo} />}
    </div>
  );
};

export default App;
