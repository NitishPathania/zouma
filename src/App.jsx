import React from 'react';
import { motion } from 'framer-motion';
import Button from './components/ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card.jsx';
import { Sparkles, Headphones, BarChart3, Shield, Layout, ArrowRight } from 'lucide-react';

const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`relative mx-auto w-full max-w-6xl px-6 md:px-8 ${className}`}>
    {children}
  </section>
);

const Fade = ({ delay = 0, y = 16, children, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const IMAGES = [
  'https://images.unsplash.com/photo-1593642634367-d91a135587b5?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1525186402429-b4ff38bedbec?q=80&w=1600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1629136601705-901b5e4b1e56?q=80&w=1600&auto=format&fit=crop',
];

export default function App() {
  return (
    <div className="min-h-screen scroll-smooth bg-white text-neutral-900 antialiased">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          aria-hidden
          className="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-300/30 via-cyan-300/20 to-emerald-300/30 blur-3xl"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200/80 bg-white/80 backdrop-blur">
        <Section className="flex items-center justify-between py-4">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 shadow-lg">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-semibold tracking-tight">Zouma AI</span>
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#features" className="text-sm text-neutral-600 hover:text-neutral-900">Solutions</a>
            <a href="#how" className="text-sm text-neutral-600 hover:text-neutral-900">How it Works</a>
            <a href="#showcase" className="text-sm text-neutral-600 hover:text-neutral-900">Case Studies</a>
            <a href="#faq" className="text-sm text-neutral-600 hover:text-neutral-900">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="outline">Sign in</Button>
            <Button className="bg-gradient-to-r from-indigo-600 to-cyan-600 text-white">Get Started</Button>
          </div>
        </Section>
      </header>

      {/* Hero */}
      <Section className="py-24 text-center">
        <Fade>
          <h1 className="bg-gradient-to-br from-neutral-900 via-neutral-900 to-neutral-600 bg-clip-text text-4xl font-extrabold text-transparent md:text-6xl">
            Elevate Customer Experience with AI-Driven Insights
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-600">
            Zouma AI helps businesses deliver exceptional customer experiences through real-time AI insights, automation, and CX analytics.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-cyan-600 text-white">
              Request a Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline">Learn More</Button>
          </div>
        </Fade>
      </Section>

      {/* Features */}
      <Section id="features" className="py-20">
        <Fade className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold">Our CX AI Capabilities</h2>
          <p className="mt-2 text-neutral-600">Empowering teams to connect, understand, and optimize customer journeys effortlessly.</p>
        </Fade>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            { icon: Headphones, title: 'AI-Assisted Support', desc: 'Boost agent efficiency with smart prompts, intent recognition, and automated ticket summaries.' },
            { icon: BarChart3, title: 'CX Analytics', desc: 'Transform feedback into actionable insights using sentiment and trend analysis.' },
            { icon: Layout, title: 'Omnichannel Integration', desc: 'Unify email, chat, and social messages into a single, AI-enhanced dashboard.' },
            { icon: Shield, title: 'Data Security', desc: 'Your customer data stays protected with enterprise-grade encryption and compliance.' },
          ].map((item, i) => (
            <Fade key={item.title} delay={0.05 * i}>
              <Card className="border-neutral-200 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-base">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100">
                      {React.createElement(item.icon, { className: 'h-5 w-5' })}
                    </div>
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-600">{item.desc}</p>
                </CardContent>
              </Card>
            </Fade>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section id="how" className="py-20">
        <Fade className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold">How Zouma AI Works</h2>
          <p className="mt-2 text-neutral-600">Simple, powerful automation tailored to your support ecosystem.</p>
        </Fade>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { n: 1, title: 'Listen', desc: 'Collect customer data across channels in real-time.' },
            { n: 2, title: 'Analyze', desc: 'AI models identify sentiment, trends, and opportunities for action.' },
            { n: 3, title: 'Optimize', desc: 'Deliver proactive recommendations and automate repetitive tasks.' },
          ].map((s, i) => (
            <Fade key={s.n} delay={0.05 * i}>
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 text-sm font-semibold">{s.n}</div>
                <div className="text-lg font-semibold">{s.title}</div>
                <p className="mt-1 text-sm text-neutral-600">{s.desc}</p>
              </div>
            </Fade>
          ))}
        </div>
      </Section>

      {/* Case studies */}
      <Section id="showcase" className="py-20">
        <Fade className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold">Proven Impact</h2>
          <p className="mt-2 text-neutral-600">Discover how Zouma AI transforms CX operations for leading brands.</p>
        </Fade>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {IMAGES.map((src, i) => (
            <motion.figure key={i} className="group overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm" whileHover={{ y: -4 }}>
              <img src={src} alt={`Case ${i + 1}`} className="aspect-video w-full object-cover" loading="lazy" />
              <figcaption className="p-4 text-sm font-medium text-neutral-700">Zouma AI Success Story #{i + 1}</figcaption>
            </motion.figure>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="py-20">
        <Fade className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold">Trusted by CX Leaders</h2>
          <p className="mt-2 text-neutral-600">Our clients see faster response times and higher satisfaction scores with Zouma AI.</p>
        </Fade>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { name: 'Sophie L.', text: 'Our NPS improved by 30% after integrating Zouma AI insights.' },
            { name: 'Ravi P.', text: 'Zouma AI automation saved hours weekly for our support team.' },
            { name: 'Nina G.', text: 'Finally, a clear view of our customer sentiment across channels.' },
          ].map((t, i) => (
            <Fade key={t.name} delay={0.05 * i}>
              <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-neutral-700">“{t.text}”</p>
                <div className="mt-4 text-sm font-medium">{t.name}</div>
              </div>
            </Fade>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section className="py-24">
        <Fade className="rounded-3xl border border-neutral-200 bg-gradient-to-br from-indigo-200/50 via-cyan-200/40 to-transparent p-8 text-center">
          <h2 className="text-3xl font-semibold">Transform Your CX with Zouma AI</h2>
          <p className="mt-2 text-neutral-700">Book a live demo to see how automation and analytics from Zouma AI can redefine your customer experience.</p>
          <div className="mt-6 flex justify-center gap-3">
            <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-cyan-600 text-white">Request Demo</Button>
            <Button size="lg" variant="outline">Contact Sales</Button>
          </div>
        </Fade>
      </Section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 py-10 bg-white/70">
        <Section className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <Sparkles className="h-4 w-4" /> <span>© {new Date().getFullYear()} Zouma AI</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-neutral-500">
            <a href="#" className="hover:text-neutral-900">Terms</a>
            <a href="#" className="hover:text-neutral-900">Privacy</a>
            <a href="#" className="hover:text-neutral-900">Contact</a>
          </div>
        </Section>
      </footer>
    </div>
  );
}
