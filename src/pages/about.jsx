
import { useEffect, useState } from 'react'
import { getAbout } from '../contentful'
import { documentToReactComponents } from '@contentful/rich-text-react-renderer'

function About() {
  const [about, setAbout] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAbout() {
      try {
        const data = await getAbout()
        setAbout(data)
      } catch (error) {
        console.error('Error fetching About:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAbout()
  }, [])

  return (
    <section className="page-wrapper about-wrapper">
      <h1 className="page-name">About Akvani</h1>

      <section className="page about-page">
        {loading ? (
          <p>Loading...</p>
        ) : (
          about.map((item) => {
            const images = item.images.filter(image => image.url)

            const paragraphs = item.description.content

            return (
              <div key={item.id} className="about-content">

                {images[0] && (
                  <div className="about-hero">
                    <img src={images[0].url} alt="Akvani" />
                  </div>
                )}

                <div className="about-description">
                  {paragraphs.map((block, index) => (
                    <div key={index} className="about-paragraph-block">

{index === 7 && images[1] && (                        <img
                          className="about-float-image right"
                          src={images[1].url}
                          alt="Akvani"
                        />
                      )}

{index === 13 && images[2] && (                        <img
                          className="about-float-image left"
                          src={images[2].url}
                          alt="Akvani"
                        />
                      )}

                      {documentToReactComponents({
                        nodeType: 'document',
                        data: {},
                        content: [block],
                      })}
                    </div>
                  ))}
                </div>

              </div>
            )
          })
        )}
      </section>
    </section>
  )
}

export default About
