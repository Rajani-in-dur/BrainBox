'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { videoService, progressService } from '@/services/api';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

export default function VideoPage() {
  const [video, setVideo] = useState(null);
  const [allVideos, setAllVideos] = useState([]);
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [hasSeeked, setHasSeeked] = useState(false);
  const playerRef = useRef(null);
  const saveIntervalRef = useRef(null);
  const router = useRouter();
  const params = useParams();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/login');
      return;
    }
    setHasSeeked(false);
    loadVideo();
    
    return () => {
      if (saveIntervalRef.current) {
        clearInterval(saveIntervalRef.current);
      }
    };
  }, [params.id, router]);

  const loadVideo = async () => {
    try {
      const videoRes = await videoService.getById(params.id);
      setVideo(videoRes.data);
      
      const allVideosRes = await videoService.getBySectionId(videoRes.data.section_id);
      setAllVideos(allVideosRes.data);
      
      const progressRes = await progressService.get(params.id);
      setProgress(progressRes.data.last_watched || 0);
    } catch (err) {
      console.error(err);
    }
  };

  const handleReady = () => {
    setIsReady(true);
    
    setTimeout(() => {
      if (progress > 0 && playerRef.current && !hasSeeked) {
        playerRef.current.seekTo(progress, 'seconds');
        setHasSeeked(true);
        console.log('Resumed from:', progress, 'seconds');
      }
    }, 1000);
    
    saveIntervalRef.current = setInterval(() => {
      if (playerRef.current) {
        const currentTime = playerRef.current.getCurrentTime();
        if (currentTime > 0) {
          saveProgress(currentTime, false);
          console.log('Saved progress:', currentTime);
        }
      }
    }, 5000);
  };

  const saveProgress = async (lastWatched, completed) => {
    try {
      await progressService.save({
        video_id: params.id,
        last_watched: lastWatched,
        completed
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleEnded = async () => {
    await saveProgress(0, true);
    
    const currentIndex = allVideos.findIndex(v => v.id === parseInt(params.id));
    if (currentIndex < allVideos.length - 1) {
      const nextVideo = allVideos[currentIndex + 1];
      router.push(`/video/${nextVideo.id}`);
    } else {
      alert('Course Completed! 🎉');
      router.push('/dashboard');
    }
  };

  if (!video) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-xl font-bold">{video.title}</h1>
          <button onClick={() => router.push('/dashboard')} className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">
            Back to Dashboard
          </button>
        </div>
      </nav>

      <div className="flex flex-col lg:flex-row h-[calc(100vh-64px)]">
        <div className="flex-1 bg-black flex items-center justify-center">
          <ReactPlayer
            ref={playerRef}
            url={video.youtube_url}
            controls
            width="100%"
            height="100%"
            onReady={handleReady}
            onEnded={handleEnded}
            config={{
              youtube: {
                playerVars: { showinfo: 1 }
              }
            }}
          />
        </div>

        <div className="w-full lg:w-80 bg-white overflow-y-auto">
          <div className="p-4 border-b">
            <h2 className="font-bold text-lg">Course Videos</h2>
          </div>
          {allVideos.map((v, index) => (
            <div
              key={v.id}
              onClick={() => router.push(`/video/${v.id}`)}
              className={`p-4 border-b cursor-pointer hover:bg-gray-50 ${v.id === parseInt(params.id) ? 'bg-blue-50' : ''}`}
            >
              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center ${v.id === parseInt(params.id) ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                  {index + 1}
                </span>
                <span className="text-sm">{v.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
