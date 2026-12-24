
import { useState } from 'react'
import '../global.css'

function Apply() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    artistName: '',
    portfolio: '',
    message: ''
  })

  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setResult('')

    const data = new FormData(e.target)

    data.append('access_key', 'b26c587b-9f82-4728-8dee-caed3fd8c4a7')
    data.append('subject', `New Akvani Submission - ${formData.artistName || formData.name}`)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data
      })

      const responseData = await response.json()

      if (responseData.success) {
        setResult('Your submission has been sent successfully!')
        setFormData({
          name: '',
          email: '',
          artistName: '',
          portfolio: '',
          message: ''
        })
        e.target.reset()
      } else {
        setResult('Something went wrong. Please try again.')
      }
    } catch (error) {
      setResult('Unable to send your submission. Please try again later.')
    }

    setLoading(false)
  }

  return (
    <section className="page-wrapper">
      <h1 className="page-name">Apply For Submissions</h1>

      <section className="page apply-page">
<div className='div-form'>
        <form className="apply-form" onSubmit={handleSubmit}>

          <label htmlFor="name"></label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            required
          />

          <label htmlFor="email"></label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email address"
            required
          />

          <label htmlFor="artistName"></label>
          <input
            type="text"
            id="artistName"
            name="artistName"
            value={formData.artistName}
            onChange={handleChange}
            placeholder="Your artist or project name"
            required
          />

          <label htmlFor="portfolio"></label>
          <input
            type="url"
            id="portfolio"
            name="portfolio"
            value={formData.portfolio}
            onChange={handleChange}
            placeholder="URL"
          />

          <label htmlFor="message"></label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Your message"
            rows="5"
            required
          />

          <button type="submit" disabled={loading}
          style={{border: '1px solid gray'}}
          >
            {loading ? 'SENDING...' : 'SUBMIT APPLICATION'}
          </button>

          {result && (
            <p className="form-result" role="status">
              {result}
            </p>
          )}

        </form>
</div>
      </section>
    </section>
  )
}

export default Apply
