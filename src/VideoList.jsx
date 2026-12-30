import { useState, useEffect } from "react";
import VideoCard from "./VideoCard";

const VideoList = () => {
    const [videos, setVideos] = useState([]);
    // const [selectedVideo, setSelectedVideo] = useState(null)

    const fetchVideos = async () => {
        // const response = await fetch('/api/videos');
        // const data = await response.json();
        // setVideos(data);
        setVideos([
            {
                "video_id": "A4EEF1E5-11CE-4EEC-B394-34C86051802C",
                "thumbnail_url": "https://netflix-videos-870329291306-ap-south-1-an.s3.ap-south-1.amazonaws.com/processed/1798621283495-video2/thumb.jpg",
                "master_playlist_url": "https://netflix-videos-870329291306-ap-south-1-an.s3.ap-south-1.amazonaws.com/processed/1798621283495-video2/master.m3u8",
                "duration": 5.76,
                "resolution": "1920x1080",
                "processing_status": "READY"
            },
            {
                "video_id": "4028E545-9F8B-458E-84B7-7ACF695E0698",
                "thumbnail_url": "https://img.magnific.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg",
                "master_playlist_url": "https://netflix-videos-870329291306-ap-south-1-an.s3.ap-south-1.amazonaws.com/processed/1797772492792-video2/master.m3u8",
                "duration": 150.00,
                "resolution": "1920x1280",
                "processing_status": "READY"
            }
        ])
    };

    useEffect(() => {
        fetchVideos();
    }, []);

    return (
        <div className="video-grid">
            {videos.map(video => (
                <VideoCard
                    key={video.video_id}
                    video={video}
                    // onPlay={handlePlay}
                />
            ))}
        </div>
    );
};

export default VideoList;
