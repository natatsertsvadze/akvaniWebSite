
import { useEffect, useState } from 'react'
import { useAudioPlayer } from './audioPlayerContext'
import play from '../assets/play.svg'
import pause from '../assets/pause.svg'
import close from '../assets/cancel.svg'
import follow from '../assets/followBtn.svg'
import { useNavigate } from 'react-router-dom'
import { getArtists } from '../contentful'

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00'

  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = Math.floor(seconds % 60)

  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`
}

// Normalize names so capitalization, spaces and slashes don't cause mismatches.
function normalizeName(name) {
  return (name || '')
    .toLowerCase()
    .replace(/[\u2044\u2215\u29f8\u2afb]/g, '/')
    .replace(/\[.*?\]/g, '')
    .replace(/[^a-z0-9]/g, '')
}


function AudioPlayer() {
  const {
    audioRef,
    playlist,
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    setVolume,
    setCurrentTime,
    setDuration,
    selectTrack,
    togglePlay,
    skip,
    seek,
    closePlayer
  } = useAudioPlayer()

  const navigate = useNavigate()

  const [isDarkMode, setIsDarkMode] = useState(false)
  const [artists, setArtists] = useState([])
  const [showArtistOptions, setShowArtistOptions] = useState(false)

  // Fetch artists from Contentful
  useEffect(() => {

    getArtists()
      .then(data => {
        setArtists(data)
      })
      .catch(error => {
        console.error('Could not load artists:', error)
      })
  }, [])

  // Split the track title into individual artist names.
const trackArtists = (currentTrack?.title || '')
  .split('&')
  .map(name => normalizeName(name))
  .filter(Boolean)


const matchedArtists = artists.filter(artist => {
  const artistNames = [
    artist.artistName,
    artist.stageName
  ]
    .filter(Boolean)
    .map(name => normalizeName(name))

  return artistNames.some(name => trackArtists.includes(name))
})
  .filter((artist, index, self) =>
    index === self.findIndex(item => item.id === artist.id)
  ) 


  // Debugging: check which artists are actually being matched.
  useEffect(() => {
    if (currentTrack) {
    }
  }, [currentTrack, artists])

  // Handle follow button
  const handleFollowArtist = () => {
    if (matchedArtists.length === 1) {
      navigate(`/artists/${matchedArtists[0].id}`)
      setShowArtistOptions(false)
    } else if (matchedArtists.length > 1) {
      setShowArtistOptions(previous => !previous)
    }
  }

  // Close popup when changing tracks
  useEffect(() => {
    setShowArtistOptions(false)
  }, [currentTrack])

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

  // Apply volume whenever it changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = Number(volume)
    }
  }, [volume, audioRef])

  // Handle audio playback
  useEffect(() => {
    const audio = audioRef.current

    if (!audio || !currentTrack?.audio) return

    if (!isPlaying) {
      audio.pause()
      return
    }

    const playAudio = () => {
      audio.play().catch(error => {
        if (error.name !== 'AbortError') {
          console.error('Audio playback error:', error)
        }
      })
    }

    if (audio.getAttribute('src') !== currentTrack.audio) {
      audio.pause()
      audio.src = currentTrack.audio
      audio.load()

      audio.addEventListener('canplay', playAudio, { once: true })

      return () => {
        audio.removeEventListener('canplay', playAudio)
      }
    }

    playAudio()
  }, [currentTrack, isPlaying, audioRef])

  // Don't render the player until a track is selected
  if (!currentTrack) return null

  return (
    <div className="audio-player">

      <audio
        ref={audioRef}
        src={currentTrack?.audio || undefined}
        onTimeUpdate={event =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={event =>
          setDuration(event.currentTarget.duration)
        }
        onEnded={() => {
          // Playlist remains available when a track ends.
        }}
      />

      {/* Playlist on the left */}
      <div className="audio-playlist">
        <div className="playlist-tracks">
          {playlist.map((track, index) => (
            <button
              key={track.id}
              className={`playlist-track ${
                currentTrack.id === track.id
                  ? 'active-track'
                  : ''
              }`}
              onClick={() => selectTrack(track)}
              title={track.title}
            >
              <span className="playlist-track-title">
                {track.title || `Track ${index + 1}`}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Current track and controls */}
      <div className="audio-player-main">

        <div className="audiocontrols-with-volume">

          <div className="audio-player-controls">

            <button
              className="audio-control-button"
              onClick={() => skip(-10)}
              aria-label="Back 10 seconds"
            >
              -10
            </button>

            <button
              className="audio-control-button main-play-button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              <img
                src={isPlaying ? pause : play}
                alt=""
                className={`audio-icon ${
                  isDarkMode ? 'dark-mode-icon' : ''
                }`}
              />
            </button>

            <button
              className="audio-control-button"
              onClick={() => skip(10)}
              aria-label="Forward 10 seconds"
            >
              +10
            </button>

          </div>

          <div className="audio-volume">
            <span>−</span>

            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={event =>
                setVolume(Number(event.target.value))
              }
              aria-label="Volume"
            />

            <span>+</span>
          </div>

        </div>

        <div className="audio-progress">

          <span>{formatTime(currentTime)}</span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            value={Math.min(currentTime, duration || 0)}
            onChange={event =>
              seek(Number(event.target.value))
            }
            aria-label="Audio progress"
          />

          <span>{formatTime(duration)}</span>

        </div>

      </div>

      {/* Close and follow buttons */}
      <div className="audio-player-actions">

        <button
          className="audio-player-close"
          onClick={closePlayer}
          aria-label="Close audio player"
        >
          <img
            src={close}
            alt=""
            className={`audio-icon ${
              isDarkMode ? 'dark-mode-icon' : ''
            }`}
          />
        </button>

        {matchedArtists.length > 0 && (
          <div className="audio-follow-container">

            <button
              className="audio-player-follow"
              onClick={handleFollowArtist}
              title={
                matchedArtists.length === 1
                  ? `View ${matchedArtists[0].artistName}'s artist page`
                  : 'Choose an artist'
              }
              aria-label="View artist page"
              aria-expanded={
                matchedArtists.length > 1
                  ? showArtistOptions
                  : undefined
              }
            >
              <img
                src={follow}
                alt=""
                className={`audio-icon ${
                  isDarkMode ? 'dark-mode-icon' : ''
                }`}
              />
            </button>

            {showArtistOptions && matchedArtists.length > 1 && (
              <div className="audio-follow-dropdown">
                {matchedArtists.map(artist => (
                  <button
                    key={artist.id}
                    onClick={() => {
                      navigate(`/artists/${artist.id}`)
                      setShowArtistOptions(false)
                    }}
                  >
                    {artist.artistName}
                  </button>
                ))}
              </div>
            )}

          </div>
        )}

      </div>

    </div>
  )
}

export default AudioPlayer
