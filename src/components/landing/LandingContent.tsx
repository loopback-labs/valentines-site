import { useState, type ReactNode } from "react";
import {
  Heart,
  Sparkles,
  Zap,
  Share2,
  BarChart3,
  Image as ImageIcon,
  LogIn,
  Palette,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { randomFloatingHearts } from "@/lib/decorations";

// Pure landing page markup. It must not import AuthContext or the Supabase
// client: it is also rendered to static HTML at build time (src/prerender.tsx),
// where those modules can't load.

export const heroCtaClassName =
  "h-14 px-8 text-lg bg-gradient-love hover:opacity-90 glow-pink hover-grow";

const steps = [
  {
    icon: LogIn,
    title: "1. Sign in",
    text: "Create a free account with email or Google. It takes a few seconds.",
  },
  {
    icon: Palette,
    title: "2. Make it yours",
    text: "Pick a template (Classic, Meme GIF or Teddy Bear) and one of five themes, write your question, and add your own photos.",
  },
  {
    icon: Send,
    title: "3. Share your link",
    text: "Send your unique link over WhatsApp, Instagram or text, then watch for their answer on your dashboard.",
  },
];

const faqs = [
  {
    q: "Is Love Link free?",
    a: "Yes. Creating and sharing a Valentine website on Love Link is completely free.",
  },
  {
    q: "Can they actually click No?",
    a: "They can try! The No button runs away and changes its text every time they go for it, so Yes is the only answer that sticks.",
  },
  {
    q: "Can I password-protect my Valentine page?",
    a: "Yes. Turn on password protection and only someone who knows the password can open your page.",
  },
  {
    q: "Can I add our photos?",
    a: "Yes. Upload your own photos and show them as the background of your page, or as a surprise after they say yes.",
  },
  {
    q: "Will I know when they say yes?",
    a: "Yes. Your dashboard shows how many times your page was viewed and when they clicked Yes.",
  },
  {
    q: "Can they pick a date with me?",
    a: "Turn on date planning and, after saying yes, they can choose a time, food and activity for your date. You'll see their picks in your responses.",
  },
  {
    q: "Does the person I send it to need an account?",
    a: "No. Anyone with your link can open the page and answer. Only you need an account to create it.",
  },
];

export default function LandingContent({ cta }: { cta: ReactNode }) {
  const [floatingHearts] = useState(() => randomFloatingHearts(20));

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-20">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-love opacity-10" />

        {/* Floating hearts */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {floatingHearts.map((h, i) => (
            <Heart
              key={i}
              className="absolute text-primary opacity-10 animate-float"
              style={{
                left: `${h.left}%`,
                top: `${h.top}%`,
                width: `${h.size}px`,
                height: `${h.size}px`,
                animationDelay: `${h.delay}s`,
                animationDuration: `${h.duration}s`,
              }}
              fill="currentColor"
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="relative">
              <Heart className="w-16 h-16 text-primary" fill="hsl(var(--primary))" />
              <Sparkles className="w-8 h-8 text-accent absolute -top-2 -right-2 animate-pulse" />
            </div>
          </div>

          <p className="text-2xl md:text-3xl font-bold mb-4">
            <span className="text-gradient-love bg-clip-text">Love Link</span>
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Create a "Will You Be My Valentine?" Website
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Make a cute, personalized Valentine page where
            <span className="text-primary font-semibold"> No is not an option! </span>
            💕 Free, and ready to share in seconds.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            {cta}
          </div>

          {/* Demo preview */}
          <div className="relative max-w-md mx-auto">
            <div className="bg-gradient-to-br from-pink-100 via-pink-50 to-rose-100 rounded-2xl p-8 shadow-2xl border transform hover:scale-105 transition-transform">
              <Heart className="w-12 h-12 text-pink-500 mx-auto mb-4" fill="currentColor" />
              <p className="text-xl font-bold text-pink-800 mb-2">Will You Be My Valentine?</p>
              <p className="text-pink-600 mb-4">I really like you... 💕</p>
              <div className="flex gap-3 justify-center">
                <span className="px-6 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-sm font-semibold">
                  Yes! 💕
                </span>
                <span className="px-6 py-2 bg-white border-2 border-pink-300 text-pink-600 rounded-full text-sm font-semibold">
                  No
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            How to Make Your Valentine Website
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Three steps from idea to "Yes!"
          </p>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map(({ icon: Icon, title, text }) => (
              <li key={title} className="bg-card p-8 rounded-2xl border text-center">
                <div className="w-14 h-14 bg-gradient-love rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Why Choose Love Link?</h2>
          <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            The easiest way to create a fun, shareable Valentine's message
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-2xl border hover:shadow-lg transition-shadow hover-grow">
              <div className="w-14 h-14 bg-gradient-love rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Super Easy</h3>
              <p className="text-muted-foreground">
                No coding required. Just pick your text, choose a theme, and publish in seconds!
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border hover:shadow-lg transition-shadow hover-grow">
              <div className="w-14 h-14 bg-gradient-sunset rounded-xl flex items-center justify-center mb-4">
                <Share2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Instant Sharing</h3>
              <p className="text-muted-foreground">
                Get your own unique link and share it anywhere: WhatsApp, Instagram, or a text.
              </p>
            </div>

            <div className="bg-card p-8 rounded-2xl border hover:shadow-lg transition-shadow hover-grow">
              <div className="w-14 h-14 bg-gradient-dreamy rounded-xl flex items-center justify-center mb-4">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Track Responses</h3>
              <p className="text-muted-foreground">
                See when someone views your site and clicks "Yes!" (spoiler: they will! 💕)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group bg-card rounded-2xl border p-6">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-lg">
                  <h3>{q}</h3>
                  <Heart className="w-5 h-5 shrink-0 text-primary transition-transform group-open:rotate-12" />
                </summary>
                <p className="text-muted-foreground mt-3">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="w-6 h-6 text-primary" />
              <Heart className="w-5 h-5 text-primary" fill="currentColor" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">More Love Tools 💕</h2>
            <p className="text-muted-foreground">Explore our collection of fun relationship tools!</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Love Calculator */}
            <div className="bg-card/80 backdrop-blur-sm p-6 rounded-2xl border shadow-lg hover:shadow-xl transition-shadow hover-grow">
              <div className="w-12 h-12 bg-gradient-love rounded-xl flex items-center justify-center mb-4 mx-auto">
                <Heart className="w-6 h-6 text-white" fill="currentColor" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-center">Love Calculator</h3>
              <p className="text-muted-foreground text-sm mb-4 text-center">
                Curious about your compatibility? See how strong your connection is! 💘
              </p>
              <Button asChild variant="outline" size="sm" className="w-full hover-grow">
                <a href="https://lovemeter.merchandice.in/" target="_blank" rel="noopener noreferrer">
                  <Heart className="w-4 h-4 mr-2" />
                  Try Now
                </a>
              </Button>
            </div>

            {/* Memory Wall */}
            <div className="bg-card/80 backdrop-blur-sm p-6 rounded-2xl border shadow-lg hover:shadow-xl transition-shadow hover-grow">
              <div className="w-12 h-12 bg-gradient-sunset rounded-xl flex items-center justify-center mb-4 mx-auto">
                <ImageIcon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-center">Memory Wall</h3>
              <p className="text-muted-foreground text-sm mb-4 text-center">
                Create a beautiful wall of memories with your special moments! 📸
              </p>
              <Button asChild variant="outline" size="sm" className="w-full hover-grow">
                <a href="https://memorywall.merchandice.in" target="_blank" rel="noopener noreferrer">
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Try Now
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-card">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary" fill="currentColor" />
            <span className="font-semibold">Love Link</span>
          </div>
          <p className="text-sm text-muted-foreground">Made with 💕 for spreading love</p>
        </div>
      </footer>
    </div>
  );
}
