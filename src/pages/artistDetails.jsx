
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getArtistById } from '../contentful'

import instagram from '../assets/instagram.svg'
import facebook from '../assets/facebook.svg'
import behance from '../assets/behance.svg'
import soundcloud from '../assets/soundcloud.svg'
import bandcamp from '../assets/bandcamp.svg'
import link from '../assets/URl.svg'
import linktree from '../assets/linktree.svg'

import { documentToReactComponents } from '@contentful/rich-text-react-renderer'

function ArtistDetails() {
  const { id } = useParams()

  const [artist, setArtist] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Detect theme changes
  useEffect(() => {
    const checkTheme = () => {
      const textColor = getComputedStyle(document.documentElement).color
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

  // Fetch artist from Contentful
  useEffect(() => {
    async function fetchArtist() {
      try {
        console.log('Requested artist ID:', id)

        setLoading(true)
        const data = await getArtistById(id)

        console.log('Received artist:', data)
        console.log('BIO:', data.bio)
        console.log('BIO TYPE:', typeof data.bio)

        setArtist(data)
      } catch (err) {
        console.error('Artist loading error:', err)
        setError(err.message || 'Could not load artist.')
      } finally {
        setLoading(false)
      }
    }

    fetchArtist()
  }, [id])

  if (loading) return <p>Loading artist...</p>
  if (error) return <p>ERROR: {error}</p>
  if (!artist) return <p>Artist not found.</p>

  return (
    <section className="page-wrapper">

      <h1 className="page-name">{artist.artistName}</h1>

      <section className="page artist-details">

        <div className="image-scoials-div">

          {artist.image && (
            <img
              src={artist.image}
              alt={artist.artistName}
              className="artist-details-image"
            />
          )}

          <p
            style={{
              fontFamily: 'Frijole',
              borderBottom: '1px solid var(--border)',
              paddingBottom: '5px'
            }}
          >
            {artist.fieldOfWork}
          </p>

          <div className="artist-socials">

            {artist.instagram && (
              <a href={artist.instagram} target="_blank" rel="noopener noreferrer">
                <img
                  src={instagram}
                  alt="Instagram"
                  className={`audio-icon ${isDarkMode ? 'dark-mode-icon' : ''}`}
                />
              </a>
            )}

            {artist.facebook && (
              <a href={artist.facebook} target="_blank" rel="noopener noreferrer">
                <img
                  src={facebook}
                  alt="Facebook"
                  className={`audio-icon ${isDarkMode ? 'dark-mode-icon' : ''}`}
                />
              </a>
            )}

            {artist.behance && (
              <a href={artist.behance} target="_blank" rel="noopener noreferrer">
                <img
                  src={behance}
                  alt="Behance"
                  className={`audio-icon ${isDarkMode ? 'dark-mode-icon' : ''}`}
                />
              </a>
            )}

            {artist.soundcloud && (
              <a href={artist.soundcloud} target="_blank" rel="noopener noreferrer">
                <img
                  src={soundcloud}
                  alt="SoundCloud"
                  className={`audio-icon ${isDarkMode ? 'dark-mode-icon' : ''}`}
                />
              </a>
            )}

            {artist.bandcamp && (
              <a href={artist.bandcamp} target="_blank" rel="noopener noreferrer">
                <img
                  src={bandcamp}
                  alt="Bandcamp"
                  className={`audio-icon ${isDarkMode ? 'dark-mode-icon' : ''}`}
                />
              </a>
            )}

            {artist.url && (
              <a href={artist.url} target="_blank" rel="noopener noreferrer">
                <img
                  src={link}
                  alt="Website"
                  className={`audio-icon ${isDarkMode ? 'dark-mode-icon' : ''}`}
                />
              </a>
            )}

            {artist.linktree && (
              <a href={artist.linktree} target="_blank" rel="noopener noreferrer">
                <img
                  src={linktree}
                  alt="Linktree"
                  className={`audio-icon ${isDarkMode ? 'dark-mode-icon' : ''}`}
                />
              </a>
            )}

          </div>
        </div>

        {/* All Contentful Rich Text stays inside one bio container */}
        <div className="artist-bio">
          {artist.bio && documentToReactComponents(artist.bio)}
        </div>

      </section>
    </section>
  )
}

export default ArtistDetails
