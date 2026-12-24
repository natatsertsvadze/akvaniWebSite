
import { useEffect, useRef, useState } from 'react'
import nextBtn from '../../assets/next-btn.svg'
import prevBtn from '../../assets/prev-btn.svg'
import './imageCarousel.css'
import { Link } from 'react-router-dom'
import { getArtists } from '../../contentful'

function ImageCarousel({ images = [], title = 'Image gallery' }) {
  const carouselRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [artists, setArtists] = useState([])

  useEffect(() => {
    async function fetchArtists() {
      try {
        const data = await getArtists()
        setArtists(data)
      } catch (error) {
        console.error('Could not load artists:', error)
      }
    }

    fetchArtists()
  }, [])

  // Keep both the image URL and its Contentful asset title
  const imageItems = images
    .map(image => {
      if (typeof image === 'string') {
        return {
          url: image,
          title: ''
        }
      }

      return {
        id: image?.id,
        url: image?.url,
        title: image?.title || ''
      }
    })
    .filter(image => image.url)

  // Reset carousel when images change
  useEffect(() => {
    setCurrentIndex(0)

    if (carouselRef.current) {
      carouselRef.current.scrollTo({
        left: 0,
        behavior: 'instant'
      })
    }
  }, [images])

  // Navigate to a specific image
  const goToImage = (index) => {
    if (!carouselRef.current) return

    const newIndex = Math.max(
      0,
      Math.min(index, imageItems.length - 1)
    )

    const slides = carouselRef.current.querySelectorAll(
      '.carousel-slide'
    )

    const targetSlide = slides[newIndex]

    if (!targetSlide) return

    carouselRef.current.scrollTo({
      left: targetSlide.offsetLeft,
      behavior: 'smooth'
    })

    setCurrentIndex(newIndex)
  }

  // Update counter when scrolling manually
  const handleScroll = () => {
    if (!carouselRef.current) return

    const slides = carouselRef.current.querySelectorAll(
      '.carousel-slide'
    )

    let closestIndex = 0
    let smallestDistance = Infinity

    slides.forEach((slide, index) => {
      const distance = Math.abs(
        slide.offsetLeft - carouselRef.current.scrollLeft
      )

      if (distance < smallestDistance) {
        smallestDistance = distance
        closestIndex = index
      }
    })

    setCurrentIndex(closestIndex)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target

      if (
        target instanceof HTMLElement &&
        (
          target.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
        )
      ) {
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        goToImage(currentIndex + 1)
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goToImage(currentIndex - 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [currentIndex, imageItems.length])

  // Find an artist by artistName OR stageName
  const findArtist = (name) => {
    const normalizedName = name.trim().toLowerCase()

    return artists.find(artist =>
      artist.artistName?.trim().toLowerCase() === normalizedName ||
      artist.stageName?.trim().toLowerCase() === normalizedName
    )
  }

  // Split image title into individual names and link matches
  const renderImageTitle = (imageTitle) => {
    if (!imageTitle) return null

    const names = imageTitle.split(/(\s*&\s*)/)

    return names.map((part, index) => {
      // Keep the ampersand and surrounding spacing unchanged
      if (part.trim() === '&') {
        return part
      }

      const matchedArtist = findArtist(part)

      return matchedArtist ? (
        <Link
          key={`${part}-${index}`}
          to={`/artists/${matchedArtist.id}`}
          className="artist-name-link"
        >
          {part}
        </Link>
      ) : (
        part
      )
    })
  }

  if (!imageItems.length) return null

  return (
    <div className="image-carousel">

      <div
        className={`carousel-viewport ${
          imageItems.length > 1 ? 'show-scroll-hint' : ''
        }`}
        ref={carouselRef}
        onScroll={handleScroll}
      >
        {imageItems.map((image, index) => (
          <div
            className="carousel-slide"
            key={`${image.id || image.url}-${index}`}
          >
            <img
              src={image.url}
              alt={`${title} - Image ${index + 1}`}
              draggable="false"
            />
          </div>
        ))}
      </div>

      {imageItems.length > 1 && (
        <>
          <button
            type="button"
            className="prev-btn"
            onClick={() => goToImage(currentIndex - 1)}
            disabled={currentIndex === 0}
            aria-label="Previous image"
          >
            <img src={prevBtn} alt="" />
          </button>

          <button
            type="button"
            className="next-btn"
            onClick={() => goToImage(currentIndex + 1)}
            disabled={currentIndex === imageItems.length - 1}
            aria-label="Next image"
          >
            <img src={nextBtn} alt="" />
          </button>
        </>
      )}

      <div className="carousel-info">
        <span className="carousel-image-name">
          {renderImageTitle(imageItems[currentIndex]?.title)}
        </span>

        <span className="carousel-counter">
          {currentIndex + 1} / {imageItems.length}
        </span>
      </div>

    </div>
  )
}

export default ImageCarousel
