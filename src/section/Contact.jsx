import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [errorMessage, setErrorMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    const name = formData.name.trim()
    const email = formData.email.trim()
    const subject = formData.subject.trim()
    const message = formData.message.trim()

    if (name === '' || email === '' || subject === '' || message === '') {
      setErrorMessage('Please fill in all the mandatory fields.')
      setSuccess(false)
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailPattern.test(email)) {
      setErrorMessage('Please enter a valid email address.')
      setSuccess(false)
      return
    }

    if (message.length < 10) {
      setErrorMessage('Message must contain at least 10 characters.')
      setSuccess(false)
      return
    }

    setErrorMessage('')
    setSuccess(true)
    console.log(formData)

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    })
  }

  return (
    <section
      id="contact"
      className="py-20 px-6 bg-zinc-950 text-zinc-100"
    >
      <SectionTitle
        title="Contact Me"
        subtitle="Let's get in touch"
      />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-xl mx-auto space-y-5"
      >
        <div>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            className="w-full p-3 mt-2 rounded-lg bg-zinc-900 border border-zinc-800"
          />
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full p-3 mt-2 rounded-lg bg-zinc-900 border border-zinc-800"
          />
        </div>

        <div>
          <label>Subject</label>
          <input
            type="text"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            className="w-full p-3 mt-2 rounded-lg bg-zinc-900 border border-zinc-800"
          />
        </div>

        <div>
          <label>Message</label>
          <textarea
            rows="5"
            placeholder="Write your message"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            className="w-full p-3 mt-2 rounded-lg bg-zinc-900 border border-zinc-800"
          />
        </div>

        {errorMessage && (
          <p className="text-red-400 text-sm text-center">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          className="w-full bg-zinc-100 text-zinc-950 py-3 rounded-lg font-semibold "
        >
          Send Message
        </button>

        {success && (
          <p className="text-green-400 text-center">
            Message submitted successfully!
          </p>
        )}
      </form>
    </section>
  )
}

export default Contact