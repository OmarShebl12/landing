import Link from 'next/link';
import { Button } from '@kingtut/ui';
import { ArrowRight, CheckCircle } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white px-4 py-20 md:py-32">
      <div className="container mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                Learn from the{' '}
                <span className="text-primary">Best Tutors</span> Online
              </h1>
              <p className="text-xl text-muted-foreground md:text-2xl">
                Connect with expert tutors for personalized learning experiences. 
                Achieve your academic goals with one-on-one support.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link href="/signup">
                    Start Learning Today
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/tutors/apply">Become a Tutor</Link>
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>No upfront costs</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Verified expert tutors</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>24/7 availability</span>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image Placeholder */}
          <div className="relative">
            <div className="aspect-square rounded-xl bg-gradient-to-tr from-blue-500 to-purple-500 shadow-2xl">
              {/* Replace with actual image */}
              <div className="absolute inset-0 flex items-center justify-center text-white">
                <span className="text-2xl font-semibold">Hero Image</span>
              </div>
            </div>
            
            {/* Floating Stats Cards */}
            <div className="absolute -bottom-6 -left-6 rounded-lg bg-white p-4 shadow-xl">
              <div className="text-2xl font-bold">10,000+</div>
              <div className="text-sm text-muted-foreground">Active Students</div>
            </div>
            <div className="absolute -top-6 -right-6 rounded-lg bg-white p-4 shadow-xl">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm text-muted-foreground">Expert Tutors</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
