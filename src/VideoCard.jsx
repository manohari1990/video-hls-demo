import { useNavigate } from 'react-router-dom'

const VideoCard = ({ video }) => {

    const navigate = useNavigate();
    const handlePlay = () => {
        navigate(`/videos/${video.video_id}`);
    };


    return (
        <div className="video-card">
            <div className="thumbnail-container">
                <img
                    src={video.thumbnail_url}
                    alt="Video thumbnail"
                    className="video-thumbnail"
                />

                <button onClick={handlePlay}>
                    <span>Play</span>
                </button>
            </div>

            <div className="video-info">
                <h3>{video.resolution}</h3>
                <p>Duration: {video.duration} seconds</p>
            </div>
        </div>
    );
};


export default VideoCard;

