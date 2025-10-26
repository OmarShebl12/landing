import Link from 'next/link';
import { Button } from '@kingtut/ui';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-20 md:py-32 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-purple-600 p-8 md:p-16 text-center text-white">
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Ready to Start Learning?
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-white/90">
              Join thousands of students achieving their academic goals with KingTut. 
              Your first session is 100% satisfaction guaranteed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/signup">
                  Get Started for Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20" asChild>
                <Link href="/demo">Watch Demo</Link>
              </Button>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute inset-0 bg-grid-white/10 [mask-image:radial-gradient(white,transparent_70%)]" />
        </div>
      </div>
    </section>
  );
}
