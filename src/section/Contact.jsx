
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import SectionTitle from '../components/SectionTitle'

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),

  email: z.string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),

  subject: z.string().trim().min(1, 'Subject is required'),

  message: z.string()
    .trim()
    .min(1, 'Message is required')
    .min(10, 'Message must contain at least 10 characters')
})

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: ''
    }
  })

  const [success, setSuccess] = useState(false)
  const onSubmit = (data) => {
    console.log(data)
    setSuccess(true)
    reset()
  }

  const onError = () => {
    setSuccess(false)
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
        onSubmit={handleSubmit(onSubmit, onError)}
        onChange={() => setSuccess(false)}
        noValidate
        className="max-w-xl mx-auto space-y-5"
      >

        <div>
          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            {...register('name')}
            className="w-full p-3 mt-2 rounded-lg bg-zinc-900 border border-zinc-800"
          />
          {errors.name && (
            <p className="text-red-400 text-sm mt-1">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            {...register('email')}
            className="w-full p-3 mt-2 rounded-lg bg-zinc-900 border border-zinc-800"
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label>Subject</label>
          <input
            type="text"
            placeholder="Enter subject"
            {...register('subject')}
            className="w-full p-3 mt-2 rounded-lg bg-zinc-900 border border-zinc-800"
          />
          {errors.subject && (
            <p className="text-red-400 text-sm mt-1">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div>
          <label>Message</label>
          <textarea
            rows="5"
            placeholder="Write your message"
            {...register('message')}
            className="w-full p-3 mt-2 rounded-lg bg-zinc-900 border border-zinc-800"
          />
          {errors.message && (
            <p className="text-red-400 text-sm mt-1">
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-zinc-100 text-zinc-950 py-3 rounded-lg font-semibold"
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