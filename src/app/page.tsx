import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Show } from "@clerk/nextjs";
import {
  Leaf,
  Bug,
  CloudSun,
  MessageSquare,
  BarChart2,
  Zap,
  Globe,
  Shield,
  Cpu,
  Droplets,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Leaf,
    title: "Crop Recommendation",
    description:
      "AI-driven crop suggestions based on soil type, pH, NPK levels, rainfall, temperature, and season for optimal yield.",
  },
  {
    icon: Bug,
    title: "Disease Detection",
    description:
      "Upload plant images for instant AI-powered disease diagnosis with treatment plans and prevention tips.",
  },
  {
    icon: MessageSquare,
    title: "Multilingual Chatbot",
    description:
      "Get farming advice in 8 Indian languages including Hindi, Tamil, Telugu, Bengali, Marathi, Punjabi, and Gujarati.",
  },
  {
    icon: CloudSun,
    title: "Weather Advisory",
    description:
      "Real-time weather data with 5-day forecasts and AI-generated farming advisories based on local conditions.",
  },
  {
    icon: BarChart2,
    title: "Data Insights",
    description:
      "Track your crop history, disease detections, and chat sessions with detailed analytics and reports.",
  },
  {
    icon: Zap,
    title: "Real-Time Assistance",
    description:
      "Instant AI responses for pest management, irrigation schedules, and market price guidance.",
  },
  {
    icon: Globe,
    title: "Location Intelligence",
    description:
      "GPS-based recommendations tailored to your exact farm location for hyper-local advice.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Your farm data is encrypted and secure. Full control over your agricultural records.",
  },
  {
    icon: Cpu,
    title: "ML-Powered Engine",
    description:
      "Backed by machine learning models trained on extensive Indian agricultural datasets for high accuracy.",
  },
  {
    icon: Droplets,
    title: "Irrigation Planning",
    description:
      "Smart irrigation scheduling based on crop water requirements, soil moisture, and weather forecasts.",
  },
];

const stats = ["10,000+ Farmers", "8 Indian Languages", "95% Accuracy Rate", "Free to Start"];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-sm">
                <Leaf className="w-4.5 h-4.5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground tracking-tight">AgroIntelX</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              {["Features", "How It Works", "Get Started"].map((label) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-muted-foreground hover:text-primary text-sm font-medium transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <Show
                when="signed-out"
                fallback={
                  <Link
                    href="/dashboard"
                    className="bg-primary hover:opacity-90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-1.5 shadow-sm"
                  >
                    Dashboard <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                }
              >
                <SignInButton mode="redirect">
                  <button className="text-foreground border border-border hover:bg-muted px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    Sign In
                  </button>
                </SignInButton>
                <SignUpButton mode="redirect">
                  <button className="bg-primary hover:opacity-90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm">
                    Get Started
                  </button>
                </SignUpButton>
              </Show>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden bg-background pt-24 pb-32">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-32 w-125 h-125 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-32 w-125 h-125 bg-accent/30 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground border border-border px-4 py-1.5 rounded-full text-xs font-semibold mb-8 tracking-wide uppercase">
            <Zap className="w-3.5 h-3.5" />
            AI-Powered Agricultural Intelligence
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-[1.1] tracking-tight">
            Smart Farming,{" "}
            <span className="text-primary">Powered by AI</span>
          </h1>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Empowering Indian farmers with crop recommendations, instant disease diagnosis,
            real-time weather advisories, and multilingual AI assistance — all in one platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Show
              when="signed-out"
              fallback={
                <Link
                  href="/dashboard"
                  className="bg-primary hover:opacity-90 text-primary-foreground px-8 py-3.5 rounded-xl text-base font-semibold transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  Go to Dashboard <ArrowRight className="w-4 h-4" />
                </Link>
              }
            >
              <SignUpButton mode="redirect">
                <button className="bg-primary hover:opacity-90 text-primary-foreground px-8 py-3.5 rounded-xl text-base font-semibold transition-all flex items-center justify-center gap-2 shadow-md">
                  Start Farming Smarter <ArrowRight className="w-4 h-4" />
                </button>
              </SignUpButton>
              <SignInButton mode="redirect">
                <button className="bg-card hover:bg-muted text-foreground border border-border px-8 py-3.5 rounded-xl text-base font-semibold transition-colors">
                  Sign In to Dashboard
                </button>
              </SignInButton>
            </Show>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            {stats.map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span className="font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Features
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
              Everything a Modern Farmer Needs
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              From soil analysis to weather forecasting, AgroIntelX brings the power of AI
              directly to your farm.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-card border border-border rounded-xl p-5 hover:shadow-md hover:border-primary/30 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 bg-secondary group-hover:bg-primary rounded-lg flex items-center justify-center mb-4 transition-colors duration-200">
                    <Icon className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors duration-200" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-1.5">{feature.title}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              Process
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
              How It Works
            </h2>
            <p className="text-muted-foreground">Three simple steps to smarter farming</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {[
              {
                step: "01",
                title: "Create Your Account",
                desc: "Sign up in seconds and set your farm location, preferred language, and crop preferences.",
              },
              {
                step: "02",
                title: "Input Your Farm Data",
                desc: "Enter soil parameters, upload plant images, or simply ask questions in your native language.",
              },
              {
                step: "03",
                title: "Get AI Recommendations",
                desc: "Receive personalized crop plans, disease treatments, and weather-based farming advice instantly.",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative text-center group">
                <div className="w-14 h-14 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center mx-auto mb-6 text-lg font-bold shadow-md group-hover:scale-105 transition-transform">
                  {item.step}
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-7 left-[calc(50%+2.5rem)] w-[calc(100%-5rem)] h-px border-t-2 border-dashed border-border" />
                )}
                <h3 className="text-base font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className="py-24 bg-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 tracking-tight">
            Ready to Transform Your Farm?
          </h2>
          <p className="text-primary-foreground/80 mb-10 max-w-xl mx-auto">
            Join thousands of farmers already using AgroIntelX to increase yields, reduce losses,
            and farm more sustainably.
          </p>
          <Show
            when="signed-out"
            fallback={
              <Link
                href="/dashboard"
                className="bg-primary-foreground hover:opacity-90 text-primary px-10 py-3.5 rounded-xl text-base font-semibold transition-all inline-flex items-center gap-2 shadow-lg"
              >
                Go to Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
            }
          >
            <SignUpButton mode="redirect">
              <button className="bg-primary-foreground hover:opacity-90 text-primary px-10 py-3.5 rounded-xl text-base font-semibold transition-all inline-flex items-center gap-2 shadow-lg">
                Get Started for Free <ArrowRight className="w-4 h-4" />
              </button>
            </SignUpButton>
          </Show>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[oklch(0.22_0.03_150)] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <Leaf className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-white font-bold">AgroIntelX</span>
            </div>
            <p className="text-sm text-white/60">AI-Powered Farming Assistant for Indian Agriculture</p>
            <p className="text-sm text-white/60">&copy; {new Date().getFullYear()} AgroIntelX. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
