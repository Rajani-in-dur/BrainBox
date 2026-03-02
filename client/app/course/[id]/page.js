'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { subjectService, videoService } from '@/services/api';

export default function CoursePage() {
  const [course, setCourse] = useState(null);
  const [videos, setVideos] = useState([]);
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    loadCourse();
  }, [params.id, router]);

  const loadCourse = async () => {
    try {
      const courseRes = await subjectService.getById(params.id);
      setCourse(courseRes.data);
      
      if (courseRes.data.sections && courseRes.data.sections.length > 0) {
        const videosRes = await videoService.getBySectionId(courseRes.data.sections[0].id);
        setVideos(videosRes.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">{course?.title}</h1>
          <button onClick={() => router.push('/dashboard')} className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">
            Back to Dashboard
          </button>
        </div>
      </nav>

      <div className="container mx-auto p-6">
        <p className="text-gray-700 mb-6">{course?.description}</p>
        
        <h2 className="text-xl font-bold mb-4">Course Videos</h2>
        <div className="bg-white rounded-lg shadow-md">
          {videos.map((video, index) => (
            <div
              key={video.id}
              onClick={() => router.push(`/video/${video.id}`)}
              className="p-4 border-b hover:bg-gray-50 cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="font-medium">{video.title}</span>
              </div>
              <span className="text-blue-600">→</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
