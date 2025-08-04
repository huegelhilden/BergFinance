"use client"

import { useState } from "react"
import { submitCallbackRequest } from "../actions/callback-request"

interface CallbackModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function CallbackModal({ isOpen, onClose }: CallbackModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (formData: FormData) => {
    setIsSubmitting(true)
    try {
      const result = await submitCallbackRequest(formData)
      if (result.success) {
        setIsSubmitted(true)
        setTimeout(() => {
          onClose()
          setIsSubmitted(false)
        }, 2000)
      }
    } catch (error) {
      console.error("Error submitting callback request:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-green-900">Rückruf anfordern</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl" aria-label="Schließen">
            ×
          </button>
        </div>

        {isSubmitted ? (
          <div className="text-center py-4">
            <div className="text-green-600 text-lg font-semibold mb-2">✓ Erfolgreich gesendet!</div>
            <p className="text-gray-600">Vielen Dank! Ich melde mich in Kürze bei Ihnen.</p>
          </div>
        ) : (
          <form action={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="callback-name" className="block text-sm font-medium text-gray-700 mb-1">
                Name *
              </label>
              <input
                type="text"
                id="callback-name"
                name="name"
                required
                className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-900 focus:border-transparent"
                placeholder="Ihr Name"
              />
            </div>

            <div>
              <label htmlFor="callback-phone" className="block text-sm font-medium text-gray-700 mb-1">
                Telefonnummer *
              </label>
              <input
                type="tel"
                id="callback-phone"
                name="phone"
                required
                className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-green-900 focus:border-transparent"
                placeholder="Ihre Telefonnummer"
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-green-900 text-white px-4 py-2 rounded hover:bg-green-800 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? "Wird gesendet..." : "Speichern"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
