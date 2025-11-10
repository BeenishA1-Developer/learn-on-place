import React from 'react';
import { Page, Course, User } from './types';

interface HeaderProps {
  navigateTo: (page: Page) => void;
  currentPage: Page;
  onViewCourse: (course: Course) => void;
  allCourses: Course[];
  loggedInUser: User | null;
  onLogout: () => void;
}

const ChevronDownIcon: React.FC<{className: string}> = ({className}) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);


export const Header: React.FC<HeaderProps> = ({ navigateTo, currentPage, onViewCourse, allCourses, loggedInUser, onLogout }) => {
  const navLinks: { name: string; page: Page }[] = [
    { name: 'Home', page: 'Home' },
    { name: 'About', page: 'About' },
    { name: 'Contact', page: 'Contact' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div onClick={() => navigateTo('Home')} className="cursor-pointer">
          <h1 className="text-2xl font-heading font-bold text-primary">Learn On Place</h1>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
           {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => navigateTo(link.page)}
              className={`text-secondary/70 hover:text-primary font-semibold transition-colors duration-300 ${currentPage === link.page ? 'text-primary' : ''}`}
            >
              {link.name}
            </button>
          ))}
          {/* Courses Dropdown */}
          <div className="relative group">
             <button
              onClick={() => navigateTo('Courses')}
              className="flex items-center text-secondary/70 hover:text-primary font-semibold transition-colors duration-300"
            >
              Courses
              <ChevronDownIcon className="w-4 h-4 ml-1" />
            </button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform group-hover:translate-y-0 translate-y-2">
                <div className="py-2 max-h-96 overflow-y-auto">
                    {allCourses.map(course => (
                        <a 
                            key={course.id} 
                            onClick={() => onViewCourse(course)}
                            className="block px-4 py-2 text-secondary/80 hover:bg-primary/10 hover:text-primary cursor-pointer"
                        >
                            {course.title}
                        </a>
                    ))}
                     <a 
                        onClick={() => navigateTo('Courses')}
                        className="block px-4 py-3 text-center font-bold text-primary bg-primary/5 hover:bg-primary/10 cursor-pointer border-t"
                    >
                        View All Courses
                    </a>
                </div>
            </div>
          </div>
        </nav>
        <div className="flex items-center space-x-4">
            {loggedInUser ? (
                <>
                    <button onClick={() => navigateTo(loggedInUser.role === 'admin' ? 'Admin' : 'Dashboard')} className="text-secondary/70 hover:text-primary font-semibold transition-colors duration-300">Dashboard</button>
                    <button onClick={onLogout} className="bg-primary text-white font-bold py-2 px-6 rounded-full hover:bg-primary-dark transition-transform duration-300 hover:scale-105 shadow-lg">
                        Logout
                    </button>
                </>
            ) : (
                <>
                    <button onClick={() => navigateTo('Login')} className="text-secondary/70 hover:text-primary font-semibold transition-colors duration-300">Login</button>
                    <button onClick={() => navigateTo('Courses')} className="bg-primary text-white font-bold py-2 px-6 rounded-full hover:bg-primary-dark transition-transform duration-300 hover:scale-105 shadow-lg">
                        Join Now
                    </button>
                </>
            )}
        </div>
      </div>
    </header>
  );
};

interface FooterProps {
  navigateTo: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigateTo }) => {
  return (
    <footer className="bg-white text-secondary border-t">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-heading font-bold mb-4 text-primary">Learn On Place</h3>
            <p className="text-secondary/80">Master Arabic. Start Today. Interactive online classes with certified teachers.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul>
              <li className="mb-2"><button onClick={() => navigateTo('Home')} className="hover:text-primary transition-colors text-secondary/80">Home</button></li>
              <li className="mb-2"><button onClick={() => navigateTo('Courses')} className="hover:text-primary transition-colors text-secondary/80">Courses</button></li>
              <li className="mb-2"><button onClick={() => navigateTo('About')} className="hover:text-primary transition-colors text-secondary/80">About Us</button></li>
              <li className="mb-2"><button onClick={() => navigateTo('BecomeTeacher')} className="hover:text-primary transition-colors text-secondary/80">Become a Teacher</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Contact Us</h4>
            <p className="text-secondary/80 mb-2">Email: contact@learnon.place</p>
            <p className="text-secondary/80">Phone: +923098650148</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary transition-colors"><FacebookIcon /></a>
              <a href="#" className="hover:text-primary transition-colors"><TwitterIcon /></a>
              <a href="#" className="hover:text-primary transition-colors"><InstagramIcon /></a>
            </div>
          </div>
        </div>
        <div className="text-center text-secondary/60 border-t border-gray-200 mt-8 pt-6">
          <p>&copy; {new Date().getFullYear()} Learn On Place. <button onClick={() => navigateTo('Admin')} className="hover:text-primary transition-colors">All Rights Reserved.</button></p>
        </div>
      </div>
    </footer>
  );
};


export const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
        <div className="flex items-center">
            {[...Array(fullStars)].map((_, i) => <StarIcon key={`full-${i}`} className="text-yellow-400 w-5 h-5" />)}
            {halfStar && <StarHalfIcon className="text-yellow-400 w-5 h-5" />}
            {[...Array(emptyStars)].map((_, i) => <StarOutlineIcon key={`empty-${i}`} className="text-yellow-400 w-5 h-5" />)}
        </div>
    );
};


interface CourseCardProps {
    course: Course;
    onViewCourse: (course: Course) => void;
}
  
export const CourseCard: React.FC<CourseCardProps> = ({ course, onViewCourse }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-500 group" style={{ perspective: '1000px' }}>
            <div className="transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:rotate-x-[-5deg]">
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-semibold text-primary">{course.category}</span>
                        <div className="flex items-center">
                            <StarRating rating={course.rating} />
                            <span className="text-xs text-gray-500 ml-1">({course.reviewCount})</span>
                        </div>
                    </div>
                    <h3 className="text-xl font-bold font-heading text-secondary mb-2 h-16">{course.title}</h3>
                    <div className="flex items-center text-sm text-gray-600 mb-4">
                        <ClockIcon className="w-4 h-4 mr-2" />
                        <span>{course.duration}</span>
                        <span className="mx-2">|</span>
                        <LevelIcon className="w-4 h-4 mr-2" />
                        <span>{course.level}</span>
                    </div>
                    <div className="flex justify-between items-center border-t pt-4">
                        <span className="text-2xl font-bold text-primary">PKR {course.price.toLocaleString()}</span>
                        <button onClick={() => onViewCourse(course)} className="font-bold text-primary hover:text-primary-dark transition-colors">View Details →</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// SVG Icon Components
export const LiveClassesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>;
export const ExpertTeachersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
export const LifetimeAccessIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
export const CertificateIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
export const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.323-1.325z" /></svg>;
export const TwitterIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616v.064c0 2.296 1.634 4.208 3.803 4.649-.6.164-1.255.214-1.939.182.593 1.875 2.309 3.245 4.35 3.282-1.718 1.342-3.886 2.115-6.231 2.058-.404 0-.802-.023-1.195-.069 2.206 1.405 4.833 2.229 7.616 2.229 9.16 0 14.162-7.592 13.843-14.462.973-.701 1.816-1.574 2.484-2.573z"/></svg>;
export const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664 4.771 4.919-4.919 1.266-.057 1.644-.069 4.85-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.359 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.359-.2 6.78-2.618 6.98-6.98.058-1.281.072-1.689.072-4.948s-.014-3.667-.072-4.947c-.2-4.359-2.618-6.78-6.98-6.98-1.281-.059-1.689-.073-4.948-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441 1.441-.645 1.441-1.441-.645-1.44-1.441-1.44z"/></svg>;
export const StarIcon: React.FC<{className: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>;
export const StarHalfIcon: React.FC<{className: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /><path d="M10 4.223v11.554l-2.8-2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>;
export const StarOutlineIcon: React.FC<{className: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976-2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>;
export const ClockIcon = ({className}: {className?: string}) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
export const LevelIcon = ({className}: {className?: string}) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;