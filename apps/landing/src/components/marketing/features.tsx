import { 
  GraduationCap, 
  Users, 
  Clock, 
  Shield, 
  DollarSign, 
  BarChart 
} from 'lucide-react';

const features = [
  {
    icon: GraduationCap,
    title: 'Expert Tutors',
    description: 'All tutors are verified experts in their subjects with proven teaching experience.',
  },
  {
    icon: Users,
    title: 'Personalized Learning',
    description: 'One-on-one sessions tailored to your learning style and pace.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Book sessions at your convenience, available 24/7 across all time zones.',
  },
  {
    icon: Shield,
    title: 'Safe & Secure',
    description: 'All tutors undergo background checks and verification for your safety.',
  },
  {
    icon: DollarSign,
    title: 'Affordable Pricing',
    description: 'Competitive rates with no hidden fees. Pay only for what you use.',
  },
  {
    icon: BarChart,
    title: 'Track Progress',
    description: 'Monitor your learning journey with detailed progress reports and analytics.',
  },
];

export function Features() {
  return (
    <section className="py-20 md:py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Why Choose KingTut?
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
            We provide the best online tutoring experience with features designed for your success.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-lg border bg-background p-6 hover:shadow-lg transition-shadow"
            >
              <div className="space-y-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
