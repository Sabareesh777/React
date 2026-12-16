
import { useState } from 'react'
import SectionTitle from '../components/SectionTitle'

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  return (
    <section
      id="contact"
      className="py-20 px-6 bg-gray-950 text-white"
    >
      <SectionTitle
        title="Contact Me"
        subtitle="Let's get in touch"
      />

      <form
      className="max-w-xl mx-auto space-y-5">

        <div>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={(e) =>
                setFormData({
                    ...formData,name: e.target.value
                })
            }
            className="w-full p-3 mt-2 rounded-lg bg-gray-800 border border-gray-700"
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e)=>
                setFormData({
                    ...formData,email:e.target.value
                })
            }
            className="w-full p-3 mt-2 rounded-lg bg-gray-800 border border-gray-700"
          />
        </div>
        <div>
          <label>Subject</label>
          <input
            type="text"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={(e)=>
                setFormData({
                    ...formData,subject:e.target.value
                })
            }
            className="w-full p-3 mt-2 rounded-lg bg-gray-800 border border-gray-700"
          />
        </div>
        <div>
          <label>Message</label>
          <textarea
            rows="5"
            placeholder="Write your message"
            value={(e)=>
                setFormData({
                    ...formData,message:e.target.value
                })
            }
            className="w-full p-3 mt-2 rounded-lg bg-gray-800 border border-gray-700"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-sky-300 hover:bg-blue-700 py-3 rounded-lg font-semibold"
        >
          Send Message
        </button>
      </form>
    </section>
  )
}
export default Contact