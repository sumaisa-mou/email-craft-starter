'use client'

import {EmailEditor, blocksToHtml} from '@sumaisa-mou/email-craft-editor'
import '@sumaisa-mou/email-craft-editor/style.css'
import {useState} from "react";

export default function Home() {
    const [blocks, setBlocks] = useState([])
    const [sending, setSending] = useState(false)
    const [message, setMessage] = useState('')

    async function handleSubmit(e) {
      setSending(true)
        setMessage('')
        const html = blocksToHtml(blocks)
        const res = await fetch('/api/send-mail', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                to: 'mousumaisa@gmail.com',
                subject: 'Test email form Email Builder',
                html
            })
        })

        const data = await res.json();
      if (data.success) {
          setMessage('Email sent successfully')
      } else {
          setMessage('Failed to send email')
      }
      setSending(false)
    }
  return (
      <div>
          <EmailEditor onBlocksChange={setBlocks} />

          <button onClick={handleSubmit} disabled={sending} style={{
              marginTop: '1rem',
              padding: '0.5rem 1rem',
              backgroundColor: sending ? 'gray' : 'blue',
              color: 'white',
              cursor: sending ? 'not-allowed' : 'pointer',
          }}> {sending ? 'Sending...' : 'Send Email'}</button>
      </div>
  )
}