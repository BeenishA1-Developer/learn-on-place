import React, { useState } from 'react';
import { Page, Course, Instructor, CourseLevel, Testimonial, User, Enrollment } from './types';
import { testimonials } from './data';
import { CourseCard, StarRating, LiveClassesIcon, ExpertTeachersIcon, LifetimeAccessIcon, CertificateIcon } from './components';

interface PageProps {
  navigateTo: (page: Page) => void;
}

interface HomePageProps extends PageProps {
  onViewCourse: (course: Course) => void;
  courses: Course[];
}

// Icon components redefined here for use within this file, avoiding complex import/export structures.
const ChevronDownIcon: React.FC<{className: string}> = ({className}) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);
const ClockIcon = ({className}: {className?: string}) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const LevelIcon = ({className}: {className?: string}) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const DocumentTextIcon = ({className}: {className?: string}) => <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;


export const HomePage: React.FC<HomePageProps> = ({ navigateTo, onViewCourse, courses }) => {
    return (
        <div className="animate-fadeIn">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-teal-50 to-cyan-100 text-secondary pt-24 pb-32">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold font-heading mb-4">Master Arabic. Start Today.</h1>
                    <p className="text-xl text-secondary/70 mb-8">Interactive online classes with certified teachers.</p>
                    <div className="space-x-4">
                        <button onClick={() => navigateTo('Courses')} className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary-dark transition-transform duration-300 hover:scale-105 shadow-lg">View All Courses</button>
                        <button onClick={() => onViewCourse(courses[0])} className="bg-white text-primary font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-transform duration-300 hover:scale-105 shadow-lg border border-primary/20">Start Free Lesson</button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
                        <div className="flex flex-col items-center">
                            <LiveClassesIcon />
                            <h3 className="font-bold font-heading text-xl mt-4 mb-2">Live Classes</h3>
                            <p className="text-gray-600">Engage with teachers and peers in real-time interactive sessions.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <ExpertTeachersIcon />
                            <h3 className="font-bold font-heading text-xl mt-4 mb-2">Expert Teachers</h3>
                            <p className="text-gray-600">Learn from certified instructors with years of experience.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <LifetimeAccessIcon />
                            <h3 className="font-bold font-heading text-xl mt-4 mb-2">Lifetime Access</h3>
                            <p className="text-gray-600">Revisit course materials anytime, anywhere, forever.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <CertificateIcon />
                            <h3 className="font-bold font-heading text-xl mt-4 mb-2">Get Certified</h3>
                            <p className="text-gray-600">Receive a certificate upon completion to showcase your skills.</p>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Popular Courses */}
            <section className="py-20 bg-light-gray">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold font-heading text-center text-secondary mb-12">Popular Courses</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {courses.slice(0, 3).map(course => (
                            <CourseCard key={course.id} course={course} onViewCourse={onViewCourse} />
                        ))}
                    </div>
                </div>
            </section>

             {/* How It Works */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl font-bold font-heading text-secondary mb-12">How It Works</h2>
                    <div className="relative">
                        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200"></div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                           <div className="flex flex-col items-center p-6 group">
                                <div className="bg-primary text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold mb-4 z-10 border-4 border-white shadow-lg transition-transform duration-300 group-hover:scale-110">1</div>
                                <h3 className="font-bold font-heading text-xl mb-2">Choose Course</h3>
                                <p className="text-gray-600">Browse our extensive catalog and find the perfect course for you.</p>
                            </div>
                            <div className="flex flex-col items-center p-6 group">
                                <div className="bg-primary text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold mb-4 z-10 border-4 border-white shadow-lg transition-transform duration-300 group-hover:scale-110">2</div>
                                <h3 className="font-bold font-heading text-xl mb-2">Join Class</h3>
                                <p className="text-gray-600">Enroll and get immediate access to live classes and materials.</p>
                            </div>
                            <div className="flex flex-col items-center p-6 group">
                                <div className="bg-primary text-white w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold mb-4 z-10 border-4 border-white shadow-lg transition-transform duration-300 group-hover:scale-110">3</div>
                                <h3 className="font-bold font-heading text-xl mb-2">Get Certified</h3>
                                <p className="text-gray-600">Complete the course and receive your professional certificate.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Testimonials */}
            <section className="py-20 bg-light-gray">
                <div className="container mx-auto px-6">
                    <h2 className="text-4xl font-bold font-heading text-center text-secondary mb-12">What Our Students Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map(testimonial => (
                             <div key={testimonial.id} className="bg-white p-8 rounded-lg shadow-lg">
                                <div className="flex items-center mb-4">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-16 h-16 rounded-full mr-4 border-2 border-primary" />
                                    <div>
                                        <h4 className="font-bold text-lg text-secondary">{testimonial.name}</h4>
                                        <StarRating rating={testimonial.rating} />
                                    </div>
                                </div>
                                <p className="text-secondary/80 italic">"{testimonial.feedback}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

             {/* Newsletter */}
            <section className="bg-light-gray py-20">
                <div className="container mx-auto px-6 text-center max-w-2xl">
                    <h2 className="text-3xl font-bold font-heading text-secondary mb-4">Subscribe to Our Newsletter</h2>
                    <p className="text-gray-600 mb-8">Get the latest news, course updates, and special offers directly to your inbox.</p>
                    <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input type="email" placeholder="Enter your email" className="flex-grow p-3 border rounded-full focus:ring-2 focus:ring-primary focus:outline-none" />
                        <button type="submit" className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary-dark transition-colors">Subscribe</button>
                    </form>
                </div>
            </section>
        </div>
    );
};


interface CoursesPageProps {
  onViewCourse: (course: Course) => void;
  courses: Course[];
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ onViewCourse, courses }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('All');
    const [level, setLevel] = useState('All');
    const [price, setPrice] = useState('All');

    const categories = ['All', ...new Set(courses.map(c => c.category))];
    const levels = ['All', ...Object.values(CourseLevel)];

    const filteredCourses = courses.filter(course => {
        return (
            course.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
            (category === 'All' || course.category === category) &&
            (level === 'All' || course.level === level) &&
            (price === 'All' || (price === 'Free' && course.price === 0) || (price === 'Paid' && course.price > 0))
        );
    });

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold font-heading text-center text-secondary mb-12">Our Courses</h1>
            
            <div className="mb-8 p-6 bg-white rounded-lg shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <input
                        type="text"
                        placeholder="Search for courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
                    />
                    <select value={category} onChange={e => setCategory(e.target.value)} className="p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none bg-white">
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                     <select value={level} onChange={e => setLevel(e.target.value)} className="p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none bg-white">
                        {levels.map(lvl => <option key={lvl} value={lvl}>{lvl}</option>)}
                    </select>
                    <select value={price} onChange={e => setPrice(e.target.value)} className="p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none bg-white">
                        <option value="All">All Prices</option>
                        <option value="Free">Free</option>
                        <option value="Paid">Paid</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCourses.map(course => (
                    <CourseCard key={course.id} course={course} onViewCourse={onViewCourse} />
                ))}
            </div>

            {/* Pagination (Static Example) */}
            <div className="flex justify-center mt-12">
                <nav className="flex items-center space-x-2">
                    <button className="px-4 py-2 text-gray-500 rounded-lg hover:bg-gray-200">Previous</button>
                    <button className="px-4 py-2 text-white bg-primary rounded-lg">1</button>
                    <button className="px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-200">2</button>
                    <button className="px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-200">3</button>
                    <button className="px-4 py-2 text-gray-500 rounded-lg hover:bg-gray-200">Next</button>
                </nav>
            </div>
        </div>
    );
};

interface CourseDetailPageProps {
    course: Course;
    instructor: Instructor;
    onViewCourse: (course: Course) => void;
    onEnroll: (course: Course) => void;
    allCourses: Course[];
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({ course, instructor, onViewCourse, onEnroll, allCourses }) => {
    const [openLesson, setOpenLesson] = useState<number | null>(course.lessons[0]?.id ?? null);
    const relatedCourses = allCourses.filter(c => c.category === course.category && c.id !== course.id).slice(0,3);

    return (
        <div className="animate-fadeIn">
            {/* Header section */}
            <div className="bg-gradient-to-br from-teal-50 to-cyan-100 text-secondary py-16">
                <div className="container mx-auto px-6 lg:flex lg:items-center lg:justify-between">
                    <div className="lg:w-2/3">
                        <p className="text-primary font-semibold">{course.category}</p>
                        <h1 className="text-4xl font-bold font-heading my-2">{course.title}</h1>
                        <p className="text-lg text-secondary/80 mb-4">{course.description}</p>
                        <div className="flex items-center space-x-4 mb-4">
                            <StarRating rating={course.rating} />
                            <span className="text-yellow-500">{course.rating} ({course.reviewCount} reviews)</span>
                            <span>Created by <span className="font-bold text-primary">{instructor.name}</span></span>
                        </div>
                         <div className="flex items-center space-x-6 text-secondary/80 mt-4">
                            <div className="flex items-center space-x-2"><ClockIcon className="w-5 h-5 text-primary" /><span>{course.duration}</span></div>
                            <div className="flex items-center space-x-2"><LevelIcon className="w-5 h-5 text-primary" /><span>{course.level}</span></div>
                            <div className="flex items-center space-x-2"><DocumentTextIcon className="w-5 h-5 text-primary" /><span>{course.lessons.length} Lessons</span></div>
                        </div>
                    </div>
                     <div className="lg:w-1/3 mt-8 lg:mt-0 flex-shrink-0 lg:ml-12">
                        <div className="bg-white text-gray-800 rounded-lg shadow-2xl p-6">
                            <img src={course.image} alt={course.title} className="w-full h-48 object-cover rounded-md mb-4" />
                            <p className="text-4xl font-bold text-primary mb-4">PKR {course.price.toLocaleString()}</p>
                            <button onClick={() => onEnroll(course)} className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-dark transition-colors">Enroll Now</button>
                            <button className="w-full mt-2 bg-gray-200 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-300 transition-colors">Start Free Lesson</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="container mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                    {/* Curriculum */}
                    <div className="mb-12">
                        <h2 className="text-3xl font-bold font-heading text-secondary mb-6">Curriculum</h2>
                        <div className="border rounded-lg bg-white overflow-hidden shadow-sm">
                            {course.lessons.map((lesson, index) => (
                                <div key={lesson.id} className={`${index < course.lessons.length - 1 ? 'border-b' : ''}`}>
                                    <button
                                        onClick={() => setOpenLesson(openLesson === lesson.id ? null : lesson.id)}
                                        className="w-full text-left p-4 flex justify-between items-center hover:bg-gray-50 focus:outline-none"
                                    >
                                        <h4 className="font-bold text-lg text-secondary">{lesson.title}</h4>
                                        <ChevronDownIcon className={`w-6 h-6 transform transition-transform duration-300 text-gray-500 ${openLesson === lesson.id ? 'rotate-180' : ''}`} />
                                    </button>
                                    <div className={`transition-all duration-500 ease-in-out overflow-hidden ${openLesson === lesson.id ? 'max-h-40' : 'max-h-0'}`}>
                                        <p className="text-gray-600 p-4 pt-0">{lesson.content}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Instructor Profile */}
                    <div className="mb-12">
                         <h2 className="text-3xl font-bold font-heading text-secondary mb-6">Instructor</h2>
                         <div className="bg-white p-6 rounded-lg flex items-start shadow-sm">
                            <img src={instructor.image} alt={instructor.name} className="w-24 h-24 rounded-full mr-6"/>
                            <div>
                                <h3 className="text-xl font-bold text-primary">{instructor.name}</h3>
                                <p className="font-semibold text-gray-700 mb-2">{instructor.experience} of experience</p>
                                <p className="text-gray-600">{instructor.bio}</p>
                            </div>
                         </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-1">
                    {/* Related Courses */}
                    <h3 className="text-2xl font-bold font-heading text-secondary mb-6">Related Courses</h3>
                    <div className="space-y-4">
                        {relatedCourses.map(relCourse => (
                           <div key={relCourse.id} onClick={() => onViewCourse(relCourse)} className="flex items-center bg-white p-3 rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                               <img src={relCourse.image} alt={relCourse.title} className="w-24 h-16 object-cover rounded-md mr-4"/>
                               <div>
                                   <h4 className="font-bold text-sm">{relCourse.title}</h4>
                                   <p className="text-xs text-gray-500">{relCourse.level}</p>
                               </div>
                           </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

interface AboutPageProps extends PageProps {
    instructors: Instructor[];
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigateTo, instructors }) => {
    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold font-heading text-center text-secondary mb-12">About Learn On Place</h1>
            
            {/* Mission Section */}
            <section className="text-center max-w-3xl mx-auto mb-20">
                <h2 className="text-3xl font-bold font-heading text-secondary mb-4">Our Mission</h2>
                <p className="text-xl text-gray-700 leading-relaxed">"Helping students around the globe master new languages, with a special focus on the richness of Arabic, anytime, anywhere, through accessible, engaging, and high-quality online education."</p>
            </section>
            
            {/* Team Section */}
            <section className="mb-20">
                <h2 className="text-3xl font-bold font-heading text-center text-secondary mb-12">Our Team</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {instructors.map(instructor => (
                        <div key={instructor.id} className="text-center">
                            <img src={instructor.image} alt={instructor.name} className="w-40 h-40 rounded-full mx-auto mb-4 shadow-lg"/>
                            <h3 className="text-xl font-bold text-primary">{instructor.name}</h3>
                            <p className="font-semibold text-gray-600 mb-2">{instructor.experience} Experience</p>
                            <p className="text-gray-600">{instructor.bio}</p>
                        </div>
                    ))}
                </div>
            </section>
            
            {/* CTA Section */}
            <section className="bg-primary text-white text-center rounded-lg p-12">
                <h2 className="text-3xl font-bold font-heading mb-4">Join Our Community</h2>
                <p className="mb-8 max-w-2xl mx-auto">Whether you're looking to learn a new skill or share your expertise with the world, there's a place for you at Learn On Place.</p>
                <div className="space-x-4">
                    <button onClick={() => navigateTo('Courses')} className="bg-white text-primary font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition-transform duration-300 hover:scale-105">Join as a Student</button>
                    <button onClick={() => navigateTo('BecomeTeacher')} className="border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white/20 transition-transform duration-300 hover:scale-105">Become a Teacher</button>
                </div>
            </section>
        </div>
    );
};

export const BecomeTeacherPage: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold font-heading text-center text-secondary mb-4">Teach at Learn On Place</h1>
            <p className="text-center text-lg text-gray-600 mb-12 max-w-2xl mx-auto">Share your knowledge, connect with students worldwide, and earn an income doing what you love.</p>
            
            <form className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="name">Full Name</label>
                        <input type="text" id="name" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" required />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="email">Email Address</label>
                        <input type="email" id="email" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" required />
                    </div>
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 font-bold mb-2" htmlFor="subject">Subject You Teach</label>
                    <input type="text" id="subject" placeholder="e.g., Modern Standard Arabic, French" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" required />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 font-bold mb-2" htmlFor="experience">Your Experience</label>
                    <textarea id="experience" rows={4} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" required></textarea>
                </div>
                 <div className="mb-6">
                    <label className="block text-gray-700 font-bold mb-2" htmlFor="resume">Upload Resume</label>
                    <input type="file" id="resume" className="w-full p-2 border rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20" />
                </div>
                <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-6 rounded-full hover:bg-primary-dark transition-colors">Submit Application</button>
            </form>
        </div>
    );
};

export const ContactPage: React.FC = () => {
    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold font-heading text-center text-secondary mb-12">Contact Us</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-2xl font-bold font-heading text-secondary mb-4">Get in Touch</h2>
                    <form className="bg-white p-8 rounded-lg shadow-lg border">
                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2" htmlFor="name">Name</label>
                            <input type="text" id="name" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2" htmlFor="email">Email</label>
                            <input type="email" id="email" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2" htmlFor="subject">Subject</label>
                            <input type="text" id="subject" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none" />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2" htmlFor="message">Message</label>
                            <textarea id="message" rows={5} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"></textarea>
                        </div>
                        <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-full hover:bg-primary-dark transition-colors">Send Message</button>
                    </form>
                </div>
                <div>
                     <h2 className="text-2xl font-bold font-heading text-secondary mb-4">Our Information</h2>
                     <div className="bg-white p-8 rounded-lg shadow-lg border">
                        <p className="mb-4"><strong>Email:</strong> contact@learnon.place</p>
                        <p className="mb-4"><strong>Phone:</strong> +923098650148</p>
                        <p><strong>Address:</strong> 123 Learning Lane, Education City, 45678</p>
                     </div>
                </div>
            </div>
        </div>
    );
};

interface LoginPageProps extends PageProps {
    onLogin: (email: string, password: string) => boolean;
}

export const LoginPage: React.FC<LoginPageProps> = ({ navigateTo, onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isShaking, setIsShaking] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const success = onLogin(email, password);
        if (!success) {
            setError('Invalid email or password.');
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500); // Duration of the shake animation
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 to-cyan-100 p-4">
            <style>{`
                @keyframes fadeIn-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fadeIn-up 0.5s ease-out forwards;
                }
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
                    20%, 40%, 60%, 80% { transform: translateX(5px); }
                }
                .animate-shake {
                    animation: shake 0.5s ease-in-out;
                }
            `}</style>
            <div className={`w-full max-w-md bg-white/60 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/20 animate-fade-in-up ${isShaking ? 'animate-shake' : ''}`}>
                <div className="text-center mb-8">
                     <h1 onClick={() => navigateTo('Home')} className="text-3xl font-heading font-bold text-primary cursor-pointer">Learn On Place</h1>
                     <p className="text-secondary/70 mt-2">Welcome back! Please sign in to continue.</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="email">Email Address</label>
                        <input 
                            type="email" 
                            id="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="e.g. admin@learnon.place"
                            className="w-full p-3 bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none transition-shadow" 
                            required 
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="password">Password</label>
                        <input 
                            type="password" 
                            id="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full p-3 bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:outline-none transition-shadow" 
                            required
                        />
                    </div>
                    {error && <p className="text-red-500 text-center mb-4">{error}</p>}
                    <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-full hover:bg-primary-dark transition-all duration-300 hover:scale-105 hover:shadow-lg">
                        Sign In
                    </button>
                    <p className="text-center mt-6 text-sm">
                        Don't have an account? 
                        <a href="#" onClick={() => navigateTo('Courses')} className="text-primary font-bold hover:underline ml-1">Register here</a>
                    </p>
                    <p className="text-center mt-2 text-sm">
                        <a href="#" onClick={() => navigateTo('Home')} className="text-gray-500 hover:underline">← Go back to Home</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

interface DashboardPageProps {
    user: User;
    onViewCertificate: (course: Course, user: User, enrollment: Enrollment) => void;
    userEnrollments: Enrollment[];
    allCourses: Course[];
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ user, onViewCertificate, userEnrollments, allCourses }) => {
    const enrolledCourses = userEnrollments.map(enrollment => {
        const course = allCourses.find(c => c.id === enrollment.course_id);
        return { ...enrollment, course };
    }).filter(e => e.course);

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="text-4xl font-bold font-heading text-secondary mb-8">My Dashboard</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold font-heading text-secondary mb-4">My Enrolled Courses</h2>
                    {enrolledCourses.length > 0 ? (
                        <div className="space-y-4">
                            {enrolledCourses.map(({ course, ...enrollment }) => (
                                <div key={enrollment.id} className="bg-white p-4 rounded-lg shadow-md border flex items-center justify-between">
                                    <div className="flex items-center">
                                        <img src={course!.image} alt={course!.title} className="w-24 h-16 object-cover rounded-md mr-4"/>
                                        <div>
                                            <h3 className="font-bold">{course!.title}</h3>
                                            {enrollment.status === 'active' ? (
                                                <p className="text-sm text-gray-500">Progress: 75%</p>
                                            ) : (
                                                <p className="text-sm text-green-600 font-semibold">Completed on {enrollment.completionDate}</p>
                                            )}
                                        </div>
                                    </div>
                                    {enrollment.status === 'active' ? (
                                        <button className="bg-primary text-white font-bold py-2 px-4 rounded-full hover:bg-primary-dark transition-colors text-sm">Continue Learning</button>
                                    ) : (
                                        <button 
                                            onClick={() => onViewCertificate(course!, user, enrollment)} 
                                            className="bg-secondary text-white font-bold py-2 px-4 rounded-full hover:bg-secondary/80 transition-colors text-sm"
                                        >
                                            Download Certificate
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                         <div className="bg-white p-8 rounded-lg shadow-md border text-center">
                            <h3 className="font-bold text-xl mb-2">No Courses Yet!</h3>
                            <p className="text-gray-600">You haven't enrolled in any courses. Explore our catalog to get started.</p>
                        </div>
                    )}
                </div>
                {/* Sidebar */}
                <div>
                     <div className="bg-white p-6 rounded-lg shadow-md border">
                        <h2 className="text-2xl font-bold font-heading text-secondary mb-4">Profile</h2>
                        <div className="flex items-center mb-4">
                            <img src="https://picsum.photos/seed/alex/100/100" alt="User" className="w-16 h-16 rounded-full mr-4" />
                            <div>
                                <h3 className="font-bold text-lg">{user.name}</h3>
                                <p className="text-sm text-gray-500">{user.email}</p>
                            </div>
                        </div>
                        <button className="w-full bg-gray-200 text-gray-800 font-bold py-2 rounded-full hover:bg-gray-300 transition-colors">Edit Profile</button>
                     </div>
                </div>
            </div>
        </div>
    );
};

interface CertificatePageProps {
    user: User;
    course: Course;
    enrollment: Enrollment;
    instructors: Instructor[];
}

export const CertificatePage: React.FC<CertificatePageProps> = ({ user, course, enrollment, instructors }) => {
    const certificateId = `LOP-${course.id}-${user.id}-${enrollment.id}`;
    const instructor = instructors.find(i => i.id === course.teacher_id);

    return (
        <div className="bg-gray-100 py-12 px-4">
             <div className="max-w-4xl mx-auto text-center mb-8 no-print">
                 <button onClick={() => window.print()} className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary-dark transition-colors">
                    Print or Save as PDF
                </button>
            </div>
            <style>{`
                @media print {
                    body * { visibility: hidden; }
                    .certificate-container, .certificate-container * { visibility: visible; }
                    .certificate-container { 
                        position: absolute; 
                        left: 0; 
                        top: 0; 
                        width: 100%; 
                        height: 100%;
                        margin: 0;
                        padding: 0;
                        border: none;
                        box-shadow: none;
                    }
                    .no-print { display: none; }
                    @page {
                        size: landscape;
                        margin: 0;
                    }
                }
            `}</style>
            <div className="certificate-container max-w-4xl mx-auto bg-white p-8 border-8 border-secondary shadow-2xl">
                <div className="border-4 border-primary p-6 h-full flex flex-col justify-between">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-heading font-bold text-primary">Learn On Place</h1>
                        <p className="text-2xl text-gray-600 mt-4">Certificate of Completion</p>
                    </div>

                    <div className="text-center my-8">
                        <p className="text-lg text-gray-700 mb-2">This certifies that</p>
                        <p className="text-5xl font-bold text-primary font-signature">{user.name}</p>
                        <p className="text-lg text-gray-700 mt-4">has successfully completed the course</p>
                        <p className="text-3xl font-bold font-heading text-secondary mt-2">{course.title}</p>
                    </div>

                    <div className="mt-auto">
                        <div className="flex justify-between items-end">
                            <div className="text-center">
                                <p className="border-t-2 border-gray-400 pt-2 font-semibold font-signature text-2xl px-8">{instructor?.name || 'Lead Instructor'}</p>
                                <p className="text-sm text-gray-500">Instructor</p>
                            </div>
                            <div className="text-center">
                                <p className="border-t-2 border-gray-400 pt-2 font-semibold px-8">{enrollment.completionDate}</p>
                                <p className="text-sm text-gray-500">Date of Completion</p>
                            </div>
                        </div>
                        <p className="text-xs text-gray-400 text-left mt-4">Certificate ID: {certificateId}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};


// ADMIN PANEL COMPONENTS

// SVG Icons for Admin Panel
const DashboardIcon = () => <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>;
const CoursesIcon = () => <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v11.494m-9-5.747h18"></path><path d="M12 6.253v11.494m-9-5.747h18" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M19.253 9.747c0 3.314-2.686 6-6 6s-6-2.686-6-6 2.686-6 6-6 6 2.686 6 6z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>;
const InstructorsIcon = () => <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>;
const StudentsIcon = () => <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.12-1.28-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.12-1.28.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>;
const LogoutIcon = () => <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>;

interface AdminPageProps {
    courses: Course[];
    instructors: Instructor[];
    users: User[];
    enrollments: Enrollment[];
    onAddCourse: (course: Omit<Course, 'id' | 'rating' | 'reviewCount'>) => void;
    onUpdateCourse: (course: Course) => void;
    onDeleteCourse: (courseId: number) => void;
    onAddInstructor: (instructor: Omit<Instructor, 'id'>) => void;
    onUpdateInstructor: (instructor: Instructor) => void;
    onDeleteInstructor: (instructorId: number) => void;
}

type AdminSection = 'Dashboard' | 'Courses' | 'Instructors' | 'Students';

const StatCard: React.FC<{title: string; value: number; icon: React.ReactNode}> = ({title, value, icon}) => (
    <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
        <div className="bg-primary/10 text-primary p-4 rounded-full mr-4">{icon}</div>
        <div>
            <p className="text-gray-500 text-sm font-semibold">{title}</p>
            <p className="text-3xl font-bold">{value}</p>
        </div>
    </div>
);


export const AdminPage: React.FC<AdminPageProps> = (props) => {
    const [activeSection, setActiveSection] = useState<AdminSection>('Dashboard');

    const renderContent = () => {
        switch (activeSection) {
            case 'Dashboard':
                return (
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard title="Total Courses" value={props.courses.length} icon={<CoursesIcon />} />
                            <StatCard title="Total Instructors" value={props.instructors.length} icon={<InstructorsIcon />} />
                            <StatCard title="Total Students" value={props.users.filter(u => u.role === 'student').length} icon={<StudentsIcon />} />
                        </div>
                    </div>
                );
            case 'Courses':
                return <AdminCourses {...props} />;
            case 'Instructors':
                return <AdminInstructors {...props} />;
            case 'Students':
                 return (
                    <div>
                        <h2 className="text-3xl font-bold mb-6">Student Management</h2>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b">
                                        <th className="p-3">ID</th>
                                        <th className="p-3">Name</th>
                                        <th className="p-3">Email</th>
                                        <th className="p-3">Enrolled Courses</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {props.users.filter(u => u.role === 'student').map(user => {
                                        const userEnrollments = props.enrollments.filter(e => e.user_id === user.id).length;
                                        return (
                                            <tr key={user.id} className="border-b hover:bg-gray-50">
                                                <td className="p-3">{user.id}</td>
                                                <td className="p-3">{user.name}</td>
                                                <td className="p-3">{user.email}</td>
                                                <td className="p-3">{userEnrollments}</td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
        }
    }
    
    const navItems = [
        { name: 'Dashboard', icon: <DashboardIcon /> },
        { name: 'Courses', icon: <CoursesIcon /> },
        { name: 'Instructors', icon: <InstructorsIcon /> },
        { name: 'Students', icon: <StudentsIcon /> },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="w-64 bg-secondary text-white flex flex-col">
                <div className="p-6 text-center border-b border-gray-700">
                    <h1 className="text-2xl font-bold font-heading text-primary">Admin Panel</h1>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map(item => (
                        <button 
                            key={item.name}
                            onClick={() => setActiveSection(item.name as AdminSection)}
                            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeSection === item.name ? 'bg-primary text-white' : 'hover:bg-gray-700'}`}
                        >
                            {item.icon}
                            <span className="font-semibold">{item.name}</span>
                        </button>
                    ))}
                </nav>
                <div className="p-4 border-t border-gray-700">
                    <button className="w-full flex items-center px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors">
                        <LogoutIcon />
                        <span className="font-semibold">Logout</span>
                    </button>
                </div>
            </aside>
            
            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                {renderContent()}
            </main>
        </div>
    );
};

// Sub-components for Admin Panel Sections

const AdminCourses: React.FC<AdminPageProps> = ({ courses, instructors, onAddCourse, onUpdateCourse, onDeleteCourse }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState<Course | null>(null);

    const handleOpenModal = (course?: Course) => {
        setEditingCourse(course || null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingCourse(null);
    };

    const handleSaveCourse = (courseData: Omit<Course, 'id' | 'rating' | 'reviewCount'> | Course) => {
        if ('id' in courseData) {
            onUpdateCourse(courseData);
        } else {
            onAddCourse(courseData);
        }
        handleCloseModal();
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">Course Management</h2>
                <button onClick={() => handleOpenModal()} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors">Add New Course</button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b">
                            <th className="p-3">Title</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Price (PKR)</th>
                            <th className="p-3">Instructor</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.map(course => {
                            const instructor = instructors.find(i => i.id === course.teacher_id);
                            return (
                                <tr key={course.id} className="border-b hover:bg-gray-50">
                                    <td className="p-3 font-semibold">{course.title}</td>
                                    <td className="p-3">{course.category}</td>
                                    <td className="p-3">{course.price.toLocaleString()}</td>
                                    <td className="p-3">{instructor?.name || 'N/A'}</td>
                                    <td className="p-3 space-x-2">
                                        <button onClick={() => handleOpenModal(course)} className="text-blue-500 hover:underline">Edit</button>
                                        <button onClick={() => onDeleteCourse(course.id)} className="text-red-500 hover:underline">Delete</button>
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
            {isModalOpen && <CourseFormModal course={editingCourse} instructors={instructors} onSave={handleSaveCourse} onClose={handleCloseModal} />}
        </div>
    );
};


const AdminInstructors: React.FC<AdminPageProps> = ({ instructors, onAddInstructor, onUpdateInstructor, onDeleteInstructor }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingInstructor, setEditingInstructor] = useState<Instructor | null>(null);

    const handleOpenModal = (instructor?: Instructor) => {
        setEditingInstructor(instructor || null);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingInstructor(null);
    };

    const handleSaveInstructor = (instructorData: Omit<Instructor, 'id'> | Instructor) => {
        if ('id' in instructorData) {
            onUpdateInstructor(instructorData);
        } else {
            onAddInstructor(instructorData);
        }
        handleCloseModal();
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">Instructor Management</h2>
                <button onClick={() => handleOpenModal()} className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-colors">Add New Instructor</button>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b"><th className="p-3">Name</th><th className="p-3">Experience</th><th className="p-3">Bio</th><th className="p-3">Actions</th></tr>
                    </thead>
                    <tbody>
                        {instructors.map(instructor => (
                            <tr key={instructor.id} className="border-b hover:bg-gray-50">
                                <td className="p-3 font-semibold">{instructor.name}</td>
                                <td className="p-3">{instructor.experience}</td>
                                <td className="p-3 truncate max-w-sm">{instructor.bio}</td>
                                <td className="p-3 space-x-2">
                                    <button onClick={() => handleOpenModal(instructor)} className="text-blue-500 hover:underline">Edit</button>
                                    <button onClick={() => onDeleteInstructor(instructor.id)} className="text-red-500 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isModalOpen && <InstructorFormModal instructor={editingInstructor} onSave={handleSaveInstructor} onClose={handleCloseModal} />}
        </div>
    );
};


// Modal Forms
const CourseFormModal: React.FC<{ course: Course | null, instructors: Instructor[], onSave: (data: any) => void, onClose: () => void }> = ({ course, instructors, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        title: course?.title || '',
        description: course?.description || '',
        category: course?.category || '',
        level: course?.level || CourseLevel.Beginner,
        price: course?.price || 0,
        duration: course?.duration || '',
        teacher_id: course?.teacher_id || instructors[0]?.id,
        image: course?.image || 'https://picsum.photos/seed/newcourse/600/400',
        lessons: course?.lessons || [],
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'price' || name === 'teacher_id' ? Number(value) : value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(course ? { ...formData, id: course.id, rating: course.rating, reviewCount: course.reviewCount } : formData);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold mb-6">{course ? 'Edit Course' : 'Add New Course'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                     <div><label className="block font-semibold">Title</label><input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full p-2 border rounded" required /></div>
                     <div><label className="block font-semibold">Description</label><textarea name="description" value={formData.description} onChange={handleChange} className="w-full p-2 border rounded" required /></div>
                     <div className="grid grid-cols-2 gap-4">
                        <div><label className="block font-semibold">Category</label><input type="text" name="category" value={formData.category} onChange={handleChange} className="w-full p-2 border rounded" required /></div>
                        <div><label className="block font-semibold">Level</label><select name="level" value={formData.level} onChange={handleChange} className="w-full p-2 border rounded bg-white">{Object.values(CourseLevel).map(l => <option key={l} value={l}>{l}</option>)}</select></div>
                     </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div><label className="block font-semibold">Price (PKR)</label><input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full p-2 border rounded" required /></div>
                        <div><label className="block font-semibold">Duration</label><input type="text" name="duration" value={formData.duration} onChange={handleChange} className="w-full p-2 border rounded" required /></div>
                     </div>
                     <div><label className="block font-semibold">Instructor</label><select name="teacher_id" value={formData.teacher_id} onChange={handleChange} className="w-full p-2 border rounded bg-white">{instructors.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}</select></div>
                     
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg">Cancel</button>
                        <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg">Save Course</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const InstructorFormModal: React.FC<{ instructor: Instructor | null, onSave: (data: any) => void, onClose: () => void }> = ({ instructor, onSave, onClose }) => {
    const [formData, setFormData] = useState({
        name: instructor?.name || '',
        bio: instructor?.bio || '',
        experience: instructor?.experience || '',
        image: instructor?.image || 'https://picsum.photos/seed/newinstructor/200/200',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(instructor ? { ...formData, id: instructor.id } : formData);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6">{instructor ? 'Edit Instructor' : 'Add New Instructor'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div><label className="block font-semibold">Name</label><input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border rounded" required /></div>
                    <div><label className="block font-semibold">Experience</label><input type="text" name="experience" value={formData.experience} onChange={handleChange} className="w-full p-2 border rounded" required /></div>
                    <div><label className="block font-semibold">Bio</label><textarea name="bio" value={formData.bio} onChange={handleChange} className="w-full p-2 border rounded" required /></div>
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg">Cancel</button>
                        <button type="submit" className="bg-primary text-white font-bold py-2 px-4 rounded-lg">Save Instructor</button>
                    </div>
                </form>
            </div>
        </div>
    );
};