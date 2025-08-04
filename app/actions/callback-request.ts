"use server"

export async function submitCallbackRequest(formData: FormData) {
  const name = formData.get("name") as string
  const phone = formData.get("phone") as string

  // Simulate email sending (in production, you'd use a service like Resend, SendGrid, etc.)
  console.log("Callback request received:", { name, phone })

  // Here you would integrate with your email service
  // Example with a hypothetical email service:
  /*
  await sendEmail({
    to: 'daniel@berg-ams.de',
    subject: 'Rückruf-Anfrage von der Website',
    html: `
      <h2>Neue Rückruf-Anfrage</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Telefonnummer:</strong> ${phone}</p>
      <p>Bitte rufen Sie diese Person zurück.</p>
    `
  })
  */

  // Simulate processing time
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return {
    success: true,
    message: "Vielen Dank! Ich melde mich in Kürze bei Ihnen.",
  }
}
