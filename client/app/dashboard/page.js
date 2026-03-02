'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { subjectService, enrollmentService, progressService } from '@/services/api';

const courseImages = {
  'Python Programming': 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400',
  'Java Programming': 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400',
  'SQL Database': 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400',
  'HTML Web Development': 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
  'Generative AI': 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400',
  'DBMS': 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400'
};

const courseColors = {
  'Python Programming': { bg: 'bg-blue-500', hover: 'hover:bg-blue-600', icon: '🐍' },
  'Java Programming': { bg: 'bg-orange-500', hover: 'hover:bg-orange-600', icon: '☕' },
  'SQL Database': { bg: 'bg-purple-500', hover: 'hover:bg-purple-600', icon: '🗄️' },
  'HTML Web Development': { bg: 'bg-red-500', hover: 'hover:bg-red-600', icon: '🌐' },
  'Generative AI': { bg: 'bg-pink-500', hover: 'hover:bg-pink-600', icon: '🤖' },
  'DBMS': { bg: 'bg-teal-500', hover: 'hover:bg-teal-600', icon: '💾' }
};

export default function Dashboard() {
  const [subjects, setSubjects] = useState([]);
  const [enrolledSubjects, setEnrolledSubjects] = useState([]);
  const [progress, setProgress] = useState({});
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (!token) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(userData));
    loadData();
  }, [router]);

  const loadData = async () => {
    try {
      const [subjectsRes, enrolledRes] = await Promise.all([
        subjectService.getAll(),
        enrollmentService.getEnrollments()
      ]);
      setSubjects(subjectsRes.data);
      setEnrolledSubjects(enrolledRes.data);
      
      const progressData = {};
      for (const subject of enrolledRes.data) {
        const progressRes = await progressService.getCourseProgress(subject.id);
        progressData[subject.id] = progressRes.data.percentage;
      }
      setProgress(progressData);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEnroll = async (subjectId) => {
    try {
      await enrollmentService.enroll(subjectId);
      loadData();
    } catch (err) {
      alert(err.response?.data?.error || 'Enrollment failed');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  const isEnrolled = (subjectId) => enrolledSubjects.some(s => s.id === subjectId);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">LMS Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Welcome, {user?.name}</span>
            <button onClick={handleLogout} className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto p-8">
        <div className="relative rounded-2xl overflow-hidden mb-12" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200)', backgroundSize: 'cover', backgroundPosition: 'center', height: '280px'}}>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-purple-600/90"></div>
          <div className="relative h-full flex items-center justify-between px-12">
            <div className="backdrop-blur-sm bg-white/10 p-8 rounded-xl border border-white/20">
              <h2 className="text-4xl font-bold text-white mb-3">Welcome back, {user?.name}!</h2>
              <p className="text-white/90 text-lg mb-4">Continue your learning journey</p>
              {enrolledSubjects.length > 0 && (
                <button
                  onClick={() => router.push(`/course/${enrolledSubjects[0].id}`)}
                  className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
                >
                  Resume Last Lesson →
                </button>
              )}
            </div>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">My Enrolled Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {enrolledSubjects.map(subject => (
            <div key={subject.id} className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
              <div className="h-48 overflow-hidden relative">
                <img src={courseImages[subject.title]} alt={subject.title} className="w-full h-full object-cover" />
                <div className={`absolute top-4 right-4 ${courseColors[subject.title]?.bg} text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg`}>
                  {courseColors[subject.title]?.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{subject.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{subject.description}</p>
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{progress[subject.id] || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className={`${courseColors[subject.title]?.bg} h-2 rounded-full transition-all duration-500`} style={{width: `${progress[subject.id] || 0}%`}}></div>
                  </div>
                </div>
                <button
                  onClick={() => router.push(`/course/${subject.id}`)}
                  className="w-full bg-green-500 text-white px-4 py-3 rounded-lg font-semibold hover:bg-green-600 hover:shadow-lg transition-all duration-200"
                >
                  Continue Learning
                </button>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {subjects.filter(s => !isEnrolled(s.id)).map(subject => (
            <div key={subject.id} className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
              <div className="h-48 overflow-hidden relative">
                <img src={courseImages[subject.title]} alt={subject.title} className="w-full h-full object-cover" />
                <div className={`absolute top-4 right-4 ${courseColors[subject.title]?.bg} text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg`}>
                  {courseColors[subject.title]?.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{subject.title}</h3>
                <p className="text-gray-600 mb-6 text-sm">{subject.description}</p>
                <button
                  onClick={() => handleEnroll(subject.id)}
                  className={`w-full ${courseColors[subject.title]?.bg} ${courseColors[subject.title]?.hover} text-white px-4 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200`}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
