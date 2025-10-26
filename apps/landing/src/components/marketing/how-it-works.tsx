export function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Sign Up',
      description: 'Create your free account in less than 2 minutes. No credit card required.',
    },
    {
      number: '02',
      title: 'Find Your Tutor',
      description: 'Browse our verified tutors or let us match you with the perfect one.',
    },
    {
      number: '03',
      title: 'Book a Session',
      description: 'Schedule your first session at a time that works for you.',
    },
    {
      number: '04',
      title: 'Start Learning',
      description: 'Join your session and begin your personalized learning journey.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-32 px-4 bg-muted/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground text-lg">
            Get started with KingTut in four simple steps
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center space-y-4">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
