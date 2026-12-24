
import { useState, useRef } from 'react'
import './footer.css'

function Footer() {
  const [subscribeStatus, setSubscribeStatus] = useState('')
  const submitted = useRef(false)

  const handleSubscribe = () => {
    submitted.current = true
    setSubscribeStatus('Submitting...')
  }

  const handleBrevoResponse = () => {
    if (submitted.current) {
      setSubscribeStatus('Thank you for subscribing!')
      submitted.current = false
    }
  }

  return (
    <footer className="site-footer">

            <div className="footer-newsletter">
        <div className="sib-form">
          <div id="sib-form-container" className="sib-form-container">
            <div
              id="sib-container"
              className="sib-container sib-container--vertical"
            >
              <form
                id="sib-form"
                method="POST"
                target="brevo-hidden-frame"
                action="https://85521518.sibforms.com/serve/MUIFAMcT1cfFjrgLGih_XidBiku2PB7sMpaXdTJcUKMNIuPVIiOrRUs8OfhUbA7xJtaWwvEQNoLRchpLrKnKw-2StRku8Bi7lxUosHfHdIxSsQNteqqX1Aw8EtmftaGkTX0I03q6fFQ-SSdjspoCuX6g4K97caXe0HSQkIGElpqv965L9OGXdlbEMbGSzyktLfS6WN8wgU_FE32wVw=="
                onSubmit={handleSubscribe}
              >
                <div className="sib-form-block">
                  <p
                  style= {{fontStyle: 'italic',
                   color: 'gray'
                  }}
                  >Subscribe to our <span style={{color: 'var(--red)',  fontWeight: 'bold'}}> newsletter </span> and stay updated.</p>
                </div>

                <div className="sib-input sib-form-block">
                  <div className="form__entry entry_block">
                    <div className="form__label-row">
                      <div className="entry__field">
                        <input
                          className="input"
                          type="email"
                          id="EMAIL"
                          name="EMAIL"
                          autoComplete="off"
                          placeholder="Your email"
                          required
                        />
                      </div>
                    </div>

                    <label className="entry__error entry__error--primary" />
                  </div>
                </div>

                <div className="sib-form-block footer-subscribe">
                  <button
                    className="sib-form-block__button sib-form-block__button-with-loader"
                    type="submit"
                  >
                    SUBSCRIBE
                  </button>
                </div>

                <input
                  type="text"
                  name="email_address_check"
                  value=""
                  className="input--hidden"
                  readOnly
                  tabIndex="-1"
                  autoComplete="off"
                />

                <input type="hidden" name="locale" value="en" />
                <input type="hidden" name="html_type" value="simple" />
              </form>

              <iframe
                name="brevo-hidden-frame"
                title="Brevo form submission"
                style={{ display: 'none' }}
                onLoad={handleBrevoResponse}
              />

              {subscribeStatus && (
                <p className="subscribe-status">
                  {subscribeStatus}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="footer-info">
        <ul className= 'ul-contact-us'>
          <p style={{ color: 'gray',
            fontStyle: 'italic'
          }}>Find us:</p>
<li>
  <a
    href="https://www.youtube.com/channel/UCo-2eGEg_iYzrXG4yTKwGXA"
    target="_blank"
    rel="noopener noreferrer"
    style={{ fontStyle: 'italic' }}
  >
    YouTube
  </a>
</li>
          <li>
            <a
              href="https://www.instagram.com/akvani__/"
              target="_blank"
              rel="noopener noreferrer"
               style={{ fontStyle: 'italic' }}
            >
              Instagram
            </a>
          </li>
  <li>
<a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=akvani.collective@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  style={{ fontStyle: 'italic' }}
>
  Email
</a>
          </li>

        </ul>
      </div>



    </footer>
  )
}

export default Footer
