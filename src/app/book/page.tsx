import Navigation from '@/components/sections/navigation'
import { BookingForm } from '@/components/booking-form'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function BookPage() {
  return (
    <>
      <Navigation />
      
      <main className="min-h-screen pt-28 pb-16">


        {/* Booking Form Section - Constrained Width */}
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-6">
                <CardTitle className="font-display text-2xl font-semibold text-gray-900">
                  Schedule Your Session
                </CardTitle>
                <CardDescription className="font-body text-base text-gray-600 mt-2">
                  Fill out the form below and I'll get back to you within 24 hours to confirm your appointment details.
                </CardDescription>
              </CardHeader>
              
              <CardContent className="px-6 pb-8">
                <BookingForm />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  )
}