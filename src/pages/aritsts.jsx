
import { useEffect, useState } from 'react'
import { getArtists } from '../contentful'
import { Link } from 'react-router-dom'


function Artists() {
  const [artists, setArtists] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [hoveredArtist, setHoveredArtist] = useState(null)

  useEffect(() => {
    async function fetchArtists() {
      try {
        const data = await getArtists()
        setArtists(data)
      } catch (err) {
        console.error(err)
        setError('Could not load artists.')
      } finally {
        setLoading(false)
      }
    }

    fetchArtists()
  }, [])

  return (
    <section className="page-wrapper">
      <h1 className="page-name">Artists</h1>

      <section className="page artists-page">
        {loading && <p>Loading artists...</p>}
        {error && <p>{error}</p>}

        {!loading && !error && (
          <div className="artists-layout">

            {/* Desktop image preview */}
            <div className="artist-preview">
              {hoveredArtist?.image && (
                <img
                  src={hoveredArtist.image}
                  alt={hoveredArtist.artistName}
                />
              )}
            </div>

            {/* Desktop artist list */}
            <div className="artists-list">
              {artists.map((artist) => (
                <article style={{borderBottom: '1px solid gray'}}
                  key={artist.id}
                  className="artist-item"
                  onMouseEnter={() => setHoveredArtist(artist)}
                >
<Link to={`/artists/${artist.id}`}>
  <h2>{artist.artistName}</h2>
  <p>{artist.fieldOfWork}</p>
</Link>
                </article>
              ))}
            </div>

            {/* Mobile and tablet grid */}
            <div className="artists-mobile-grid">
              {artists.map((artist) => (
                <article
                  key={artist.id}
                  className="artist-mobile-card"
                >
                  {artist.image && (
                    <img
                      src={artist.image}
                      alt={artist.artistName}
                    />
                  )}

                <Link to={`/artists/${artist.id}`}>
  <h2>{artist.artistName}</h2>
  <p>{artist.fieldOfWork}</p>
</Link>
                </article>
              ))}
            </div>

          </div>
        )}
      </section>
    </section>
  )
}

export default Artists
