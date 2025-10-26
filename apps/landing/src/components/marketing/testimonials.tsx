import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'High School Student',
    content: 'KingTut helped me improve my math grades from a C to an A in just two months. My tutor was amazing!',
    rating: 5,
    image: '/avatars/student1.jpg',
  },
  {
    name: 'Michael Chen',
    role: 'College Student',
    content: 'The flexibility to schedule sessions around my busy schedule was a game-changer. Highly recommend!',
    rating: 5,
    image: '/avatars/student2.jpg',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Parent',
    content: "My daughter's confidence in science has skyrocketed thanks to her wonderful tutor on KingTut.",
    rating: 5,
    image: '/avatars/parent1.jpg',
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            What Our Users Say
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
            Join thousands of satisfied students and parents
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative rounded-lg border bg-card p-6 shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-muted" />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
