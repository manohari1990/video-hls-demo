
# Adaptive Bitrate Streaming (ABR) Demonstration - FRONTEND

Using the below steps I integrated the video rendition process with ReactJs app. I created new react app with HLS support:
  - Create new react app with react template
      > npm create vite@latest video-hls-demo -- --template react
      > cd video-hls-demo && npm install
  - Install hls.js dependency - HLS.js is a JavaScript library that implements an HTTP Live Streaming client. HLS.js streams media into a standard HTML `<video>` element, which handles decoding, rendering, playback, and seeking. Control playback through the [`HTMLMediaElement`] API, and use HLS.js to load assets, choose quality levels and tracks, and listen for streaming events.
      > npm install hls.js
  - In order to initialize instance of HLS stream
    hls = new Hls({
        startLevel: -1
    })
  - hls.loadSource("<src_url>:String"), to load the master playlist
  - hls.attachDedia(<video>:Object), reference of the video tag
  - We can read different events from HLS to track the stream if any interuption:
    > Hls.Events.MANIFEST_PARSED  // play the stream here
    > Hls.Events.LEVEL_SWITCHED
    > Hls.Events.FRAG_BUFFERED
  - hls.destroy(), To destroy the instance after stream completes.

# Backend process for this app is:
https://github.com/manohari1990/video-processing-service