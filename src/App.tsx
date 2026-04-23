import { useState, type FormEvent } from 'react'
import './App.css'

function App() {
  const [result, setResult] = useState('')

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setResult('Sending....')
    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', import.meta.env.VITE_WEB3FORMS_ACCESS_KEY)

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    })

    const data = await response.json()
    if (data.success) {
      setResult('Form Submitted Successfully')
      form.reset()
    } else {
      setResult('Error')
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <input type="text" name="name" placeholder="Your name" required />
      <input type="email" name="email" placeholder="you@example.com" required />
      <textarea name="message" placeholder="Your message" required></textarea>
      <button type="submit">Submit Form</button>
      <span>{result}</span>
    </form>
  )
}

export default App
