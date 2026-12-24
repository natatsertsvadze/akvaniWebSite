
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getPastById } from '../contentful'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { useAudioPlayer } from '../components/audioPlayerContext'
import play from '../assets/play.svg'
import pause from '../assets/pause.svg'
import ImageCarousel from '../components/imageCarousel/imageCarousel'

function PastDetails() {
  const { id } = useParams()

  const [past, setPast] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(false)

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

  // Fetch event
  useEffect(() => {
    async function fetchPast() {
      try {
        setLoading(true)
        const data = await getPastById(id)
        setPast(data)
      } catch (err) {
        console.error('Contentful error:', err)
        setError(err.message || 'Could not load past event.')
      } finally {
        setLoading(false)
      }
    }

    fetchPast()
  }, [id])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Could not load content.</p>
  if (!past) return <p>Past event not found.</p>

  const images = past.images || []

  const paragraphs = past.paragraph?.content || []

  const audios = (past.audios || [])
    .map((audio, index) => ({
      id: `${past.id}-${index}`,
      title: audio.title,
      description: audio.description,
      audio: audio.url,
      date: past.date
    }))
    .filter(track => track.audio)

  // Check whether this event is currently playing
  const isCurrentEvent =
    currentTrack?.id?.startsWith(`${past.id}-`)

  const isCurrentEventPlaying = isCurrentEvent && isPlaying

  const handlePlay = (e) => {
    e.stopPropagation()

    if (isCurrentEvent) {
      togglePlay()
    } else if (audios.length > 0) {
      playTrack(audios[0], audios)
    }
  }

  return (
    <section className="past-wrapper">

      <h1 className="page-name">{past.title}</h1>

      <div className="page">
        <div className="past-details-content">

          <div className="past-details-row past-details-left">

            {/* Image carousel and audio button */}
            {images.length > 0 && (
              <div className="past-details-image-container">

                <ImageCarousel
                  images={images}
                  title={past.title}
                />

                {audios.length > 0 && (
                  <button
                    className="audio-button"
                    onClick={handlePlay}
                    aria-label={
                      isCurrentEventPlaying
                        ? 'Pause event audios'
                        : 'Play event audios'
                    }
                  >
                    <img
                      src={
                        isCurrentEventPlaying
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
            )}

            {/* All Contentful paragraphs in one container */}
            {paragraphs.length > 0 && (
              <div className="past-details-text">
                {documentToReactComponents({
                  nodeType: 'document',
                  data: {},
                  content: paragraphs
                })}
              </div>
            )}

          </div>

        </div>
      </div>

    </section>
  )
}

export default PastDetails
