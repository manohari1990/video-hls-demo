import { useEffect, useRef } from "react";
import { Hls } from "hls.js"

const VideoPlayer = () => {
    const videoRef = useRef(null)

    useEffect(() => {
        console.log(videoRef.current,"==============videoRef")
        const video = videoRef.current

        if(Hls.isSupported()){
            const hls = new Hls({
                startLevel: -1
            });

            hls.loadSource("http://localhost:3000/output/1797685336815-5d06c22b0fd144a9859f48b27311ab02/master.m3u8")

            hls.attachMedia(video)

            hls.on(Hls.Events.MANIFEST_PARSED, ()=>{
                video.play()
            })

            hls.on(Hls.Events.LEVEL_SWITCHED, (event, data) => {
                console.log("Current Quality: ", hls.levels[data.level].height + "p")
            })

            hls.on(Hls.Events.FRAG_BUFFERED, () => {
                console.log("Estimated bandwidth: ", Math.round(hls.bandwidthEstimate / 1000), "kbps")
            })

            return () => hls.destroy();
        }
    }, [])

    return(
        <video
            ref={videoRef}
            controls
            width="300"
        />
    )

}

export default VideoPlayer;