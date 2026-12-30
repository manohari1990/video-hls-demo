import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import VideoPlayer from './VideoPlayer';

const VideoPlayback = () => {
    const { videoId } = useParams();
    const [video, setVideo] = useState({
                "video_id": "A4EEF1E5-11CE-4EEC-B394-34C86051802C",
                "thumbnail_url": "https://netflix-videos-870329291306-ap-south-1-an.s3.ap-south-1.amazonaws.com/processed/1798621283495-video2/thumb.jpg",
                "master_playlist_url": "https://netflix-videos-870329291306-ap-south-1-an.s3.ap-south-1.amazonaws.com/processed/1798621283495-video2/master.m3u8",
                "duration": 5.76,
                "resolution": "1920x1080",
                "processing_status": "READY"
            });

    useEffect(() => {
        const fetchVideo = async () => {
            const response = await fetch(`/api/videos/${videoId}`);
            const data = await response.json();
            setVideo(data);
        };
        fetchVideo();
    }, [videoId]);

    if (!video) return <p>Loading video...</p>;

    return (
        <div>
            <h2>{video.resolution}</h2>

            <VideoPlayer
                src={video.master_playlist_url}
                poster={video.thumbnail_url}
            />
        </div>
    );
};

export default VideoPlayback;