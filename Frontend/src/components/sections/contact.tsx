'use client'

import { useFormState, useFormStatus } from 'react-dom'
import { useEffect } from 'react'
import { useToast } from "@/hooks/use-toast"
import { submitContactForm } from '@/app/actions'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Sending...' : 'Send Message'}
    </Button>
  )
}

export default function Contact() {
  const { toast } = useToast()
  const initialState = { message: null, errors: {}, success: false }
  const [state, dispatch] = useFormState(submitContactForm, initialState)

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Success!",
        description: state.message,
      })
    } else if (state.message && !state.success) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.message,
      })
    }
  }, [state, toast])

  return (
    <section id="contact" className="bg-card">
      <div className="container mx-auto">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Get in Touch</h2>
            <p className="text-lg text-muted-foreground">
              Ready to start your project or need emergency help? Contact us now. We're available 24/7.
            </p>
            <div className="space-y-4">
              <Button asChild size="lg" className="w-full justify-start bg-accent text-accent-foreground hover:bg-accent/90">
                <a href="tel:+919421964745">
                  <Phone className="mr-4 h-6 w-6" />
                  <div>
                    <div className="text-left font-semibold">Call Us Now</div>
                    <div className="text-left font-normal">+91 94219 64745</div>
                  </div>
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full justify-start">
                <a href="https://wa.me/919421964745?text=Hello! I need an electrician." target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-4 h-6 w-6" />
                  <div>
                    <div className="text-left font-semibold">WhatsApp Us</div>
                    <div className="text-left font-normal">+91 94219 64745</div>
                  </div>
                </a>
              </Button>
            </div>
             <p className="text-muted-foreground">
              <strong>Service Area:</strong> We proudly serve all of Pune city and its surrounding neighborhoods.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Send a Message</CardTitle>
              <CardDescription>Fill out the form below and we'll get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
              <form action={dispatch} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Enter your name" required />
                  {state.errors?.name && <p className="text-sm font-medium text-destructive">{state.errors.name[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" placeholder="Enter your phone number" required type="tel" />
                  {state.errors?.phone && <p className="text-sm font-medium text-destructive">{state.errors.phone[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message (Optional)</Label>
                  <Textarea id="message" name="message" placeholder="Describe your requirement" />
                   {state.errors?.message && <p className="text-sm font-medium text-destructive">{state.errors.message[0]}</p>}
                </div>
                <SubmitButton />
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
