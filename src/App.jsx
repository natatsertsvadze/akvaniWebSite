import { Routes, Route } from 'react-router-dom'
import Header from './components/header'
import Home from './pages/home'
import About from './pages/about'
import Artists from './pages/aritsts'
import Past from './pages/past'
import Footer from './components/footer'
import ArtistDetails from './pages/artistDetails'
import Apply from './pages/apply'
import AkvaniPicksDetails from './pages/akvaniPicksDetails'
import PastDetails from './pages/pastDetails'

import AudioPlayer from './components/audioPlayer'
import { AudioPlayerProvider } from '../src/components/audioPlayerContext'

function App() {
  return (
  <AudioPlayerProvider>
    <div className="app-container">
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/artists" element={<Artists />} />
          <Route path="/past" element={<Past />} />
          <Route path="/artists/:id" element={<ArtistDetails />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/akvani-picks/:id" element={<AkvaniPicksDetails />} />
          <Route path="/past/:id" element={<PastDetails />} />
        </Routes>
      </main>

      <AudioPlayer />
      <Footer />
    </div>
  </AudioPlayerProvider>
)
}

export default App