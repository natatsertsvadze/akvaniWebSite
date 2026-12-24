
import { useEffect, useState } from 'react'
import { getUpcoming, getAkvaniPicks } from '../contentful'
import play from './../assets/play.svg'
import pause from './../assets/pause.svg'
import { useNavigate } from 'react-router-dom'
import { useAudioPlayer } from '../components/audioPlayerContext'
// import video from '../assets/akvaniAnimation.webm'
import AkvaniAnimation from '../components/animation/akvaniAnimation.jsx'

function Home() {
  const [upcoming, setUpcoming] = useState([])
  const [picks, setPicks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(false)

  const navigate = useNavigate()
const {
  playTrack,
  togglePlay,
  currentTrack,
  isPlaying
} = useAudioPlayer()

  // Detect dark/light theme
  useEffect(() => {
    const checkTheme = () => {
      const textColor = getComputedStyle(
        document.documentElement
      ).color

      const dark = textColor === 'rgb(255, 255, 255)'

      setIsDarkMode(current => current === dark ? current : dark)
    }

    checkTheme()

    const observer = new MutationObserver(checkTheme)

    observer.observe(document.documentElement, {
      attributes: true,
      childList: true,
      characterData: true,
      subtree: true
    })

    return () => observer.disconnect()
  }, [])

  // Sort items by date
  const sortByDate = (items) => {
    return [...items].sort((a, b) => {
      const getDate = (dateString) => {
        const firstDate = dateString.split('/')[0].trim()
        const [day, month, year] = firstDate.split('.').map(Number)

        return new Date(year, month - 1, day)
      }

      return getDate(a.date) - getDate(b.date)
    })
  }

  // Fetch Contentful content
  useEffect(() => {
    async function fetchContent() {
      try {
        const [upcomingData, picksData] = await Promise.all([
          getUpcoming(),
          getAkvaniPicks()
        ])

        setUpcoming(sortByDate(upcomingData))
        setPicks(sortByDate(picksData))
      } catch (err) {
        console.error('Contentful error:', err)
        setError('Could not load content.')
      } finally {
        setLoading(false)
      }
    }

    fetchContent()
  }, [])

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  return (
    <section className="page home-page">
        <AkvaniAnimation />

      {/* Background video */}
{/* <video
  className="background-video"
  autoPlay
  loop
  muted
  playsInline
  preload="auto"
>
  <source src={video} type="video/webm" />
</video> */}

      <section className="upcoming-section">
        <h2 className='home-heading first-home-heading'>
          Upcoming:
        </h2>

        <div style={{ cursor: 'default' }} className="content-grid">
          {upcoming.map((item) => (
            <article
              key={item.id}
              className='article upcoming-article'
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    objectFit: 'cover'
                  }}
                />
              )}

              <p className="grid-date">{item.date}</p>
              <h3 className="grid-title">{item.title}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="picks-section">
        <h2 className='home-heading second-home-heading'
        >
          Akvani Picks:
        </h2>

        <div className="content-grid">
          {picks.map((item) => (
            <article
              key={item.id}
              onClick={() => navigate(`/akvani-picks/${item.id}`)}
              className= 'article picks-article'
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    objectFit: 'cover',
                    borderRadius: '12px'
                  }}
                />
              )}

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <p className="grid-date">{item.date}</p>
                  <h3 className="grid-title">{item.title}</h3>
                </div>

{item.audio && (
  <button
    className="audio-button"
onClick={(e) => {
  e.stopPropagation()

  if (currentTrack?.id === item.id) {
    togglePlay()
  } else {
playTrack({
  ...item,
  title: item.audioTitle
})  }
}}
  >
    <img
      src={
        currentTrack?.id === item.id && isPlaying
          ? pause
          : play
      }
      alt=""
      className={`audio-icon ${isDarkMode ? 'dark-mode-icon' : ''}`}
    />
  </button>
)}
              </div>
            </article>
          ))}
        </div>
      </section>

    </section>
  )
}

export default Home
