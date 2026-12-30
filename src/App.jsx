import './App.css'
import VideoList from './VideoList'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import VideoPlayback from './VideoPlayback';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/videos" element={<VideoList />} />
        <Route path="/videos/:videoId" element={<VideoPlayback />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
