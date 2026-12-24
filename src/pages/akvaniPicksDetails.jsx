
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getAkvaniPickById } from '../contentful'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'
import { useAudioPlayer } from '../components/audioPlayerContext'
import play from '../assets/play.svg'
import pause from '../assets/pause.svg'

function AkvaniPicksDetails() {
  const { id } = useParams()
  const [pick, setPick] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(false)

  const { playTrack, currentTrack, isPlaying } = useAudioPlayer()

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

  useEffect(() => {
    async function fetchPick() {
      try {
        const data = await getAkvaniPickById(id)
        setPick(data)
      } catch (err) {
        console.error('Akvani Pick loading error:', err)
        setError(err.message || 'Could not load pick.')
      } finally {
        setLoading(false)
      }
    }

    fetchPick()
  }, [id])

  if (loading) return <p>Loading pick...</p>
  if (error) return <p>ERROR: {error}</p>
  if (!pick) return <p>Pick not found.</p>

  const isCurrentTrack = currentTrack?.id === pick.id

  return (
    <section className="page-wrapper">
      <h1 className="page-name">{pick.title}</h1>

      <section className="page artist-details">
        <div className="image-scoials-div">

          {pick.image && (
            <img
              src={pick.image}
              alt={pick.title}
              className="artist-details-image"
            />
          )}

          {pick.audio && (
            <button
              className="audio-button pick-audio-button"
onClick={() => playTrack({
  ...pick,
  title: pick.audioTitle
})}              aria-label={
                isCurrentTrack && isPlaying
                  ? 'Pause audio'
                  : 'Play audio'
              }
            >
              <img
                src={
                  isCurrentTrack && isPlaying
                    ? pause
                    : play
                }
                alt=""
                className={`audio-icon ${isDarkMode ? 'dark-mode-icon' : ''}`}
              />
            </button>
          )}

        </div>

        <div className="artist-bio">
          {pick.paragraph &&
            documentToReactComponents(pick.paragraph)}
        </div>
      </section>
    </section>
  )
}

export default AkvaniPicksDetails
