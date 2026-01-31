'use server'

import { z } from 'zod'

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  phone: z.string().min(10, "Please enter a valid phone number."),
  message: z.string().max(500, "Message is too long.").optional(),
})

export async function submitContactForm(prevState: any, formData: FormData) {
  
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    phone: formData.get('phone'),
    message: formData.get('message'),
  })

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'There was an error with your submission.',
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // TODO: Add logic to save the lead to Firebase Firestore
  console.log('New Lead Received:', validatedFields.data);

  return {
    success: true,
    message: 'Thank you for your message! We will get back to you shortly.',
  }
}
