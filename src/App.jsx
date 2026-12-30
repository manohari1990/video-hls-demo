import './App.css'
import VideoList from './VideoList'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import VideoPlayback from './VideoPlayback';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<VideoList />} />
        <Route path="/:videoId" element={<VideoPlayback />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
