"use client"

import type React from "react"

import { useState } from "react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // You can add actual form submission logic here
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-900 focus:border-transparent"
        required
      />
      <input
        type="email"
        name="email"
        placeholder="E-Mail"
        value={formData.email}
        onChange={handleChange}
        className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-900 focus:border-transparent"
        required
      />
      <textarea
        name="message"
        placeholder="Nachricht"
        value={formData.message}
        onChange={handleChange}
        className="w-full border border-gray-300 p-3 rounded h-32 focus:outline-none focus:ring-2 focus:ring-green-900 focus:border-transparent resize-vertical"
        required
      />
      <button
        type="submit"
        className="bg-green-900 text-white px-6 py-3 rounded hover:bg-green-800 transition-colors font-semibold"
      >
        Absenden
      </button>
    </form>
  )
}
