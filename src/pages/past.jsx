
import { useEffect, useState } from 'react'
import { getPast } from '../contentful'
import play from './../assets/play.svg'
import pause from './../assets/pause.svg'
import { useNavigate } from 'react-router-dom'
import { useAudioPlayer } from '../components/audioPlayerContext'

function Past() {
  const [past, setPast] = useState([])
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

  // Fetch past events
  useEffect(() => {
    async function fetchContent() {
      try {
        const data = await getPast()

        const sortedPast = [...data].sort((a, b) => {
          const getFirstDate = (date) => {
            const [day, month, year] = date
              .split('/')[0]
              .trim()
              .split('.')
              .map(Number)

            return new Date(year, month - 1, day)
          }

          return getFirstDate(b.date) - getFirstDate(a.date)
        })

        setPast(sortedPast)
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
    <section className="page-wrapper">
      <h1 className="page-name">Past</h1>

      <section className="page past-page">
        <div style={{ cursor: 'default' }} className="content-grid">
          {past.map((item) => {
            const tracks = (item.audios || []).map((audio, index) => ({
              id: `${item.id}-${index}`,
              title: audio.title,
              description: audio.description,
              audio: audio.url,
              date: item.date
            }))

            const isCurrentEvent = currentTrack?.id?.startsWith(
              `${item.id}-`
            )

            return (
              <article
                className="picks-article"
                key={item.id}
                onClick={() => navigate(`/past/${item.id}`)}
                style={{
                  overflow: 'hidden',
                  borderRadius: '12px',
                  backgroundColor: 'lightgray',
                  cursor: 'pointer'
                }}
              >
{item.images?.[0] && (
  <img
    src={item.images[0].url}
    alt={item.images[0].title || item.title}
    style={{
      width: '100%',
      aspectRatio: '1 / 1',
      objectFit: 'cover'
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
                    <p
                      style={{ fontFamily: 'Frijole' }}
                      className="grid-date"
                    >
                      {item.date}
                    </p>

                    <h3
                      style={{ fontFamily: 'Frijole' }}
                      className="grid-title"
                    >
                      {item.title}
                    </h3>
                  </div>

                  {tracks.length > 0 && (
                    <button
                      className="audio-button"
                      onClick={(e) => {
                        e.stopPropagation()

                        if (isCurrentEvent) {
                          togglePlay()
                        } else {
                          playTrack(tracks[0], tracks)
                        }
                      }}
                      aria-label={
                        isCurrentEvent && isPlaying
                          ? 'Pause event audios'
                          : 'Play event audios'
                      }
                    >
                      <img
                        src={
                          isCurrentEvent && isPlaying
                            ? pause
                            : play
                        }
                        alt=""
                        className={`audio-icon ${
                          isDarkMode ? 'dark-mode-icon' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </section>
  )
}

export default Past
