
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BrainCircuit, BookOpen, BarChart3, Users, CheckCircle2, Zap, ArrowRight, Sparkles } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <header className="border-b bg-white/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-2 rounded-lg shadow-sm">
              <BrainCircuit className="h-6 w-6 text-white" />
            </div>
            <span className="font-headline text-xl font-bold text-primary">SmartRead AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How it Works</Link>
          </nav>
          <div className="flex items-center gap-3">
            <Button asChild className="rounded-full shadow-lg hover:shadow-primary/20 transition-all">
              <Link href="/dashboard">Launch Dashboard <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-primary/10 via-background to-background relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-30 pointer-events-none">
            <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-[120px]"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-accent rounded-full blur-[120px]"></div>
          </div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full border shadow-sm mb-8 animate-bounce">
              <Sparkles className="h-4 w-4 text-yellow-500" />
              <span className="text-xs font-bold uppercase tracking-wider text-primary">Zero Login Required</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 max-w-5xl mx-auto leading-[1.1] font-headline font-bold">
              Master Any Text with <span className="text-primary bg-clip-text">AI-Powered</span> Tutoring
            </h1>
            <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Transform PDFs and documents into interactive quizzes, flashcards, and study guides instantly. 
              Start mastering your material in seconds—no account needed.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button size="lg" className="h-16 px-12 text-xl rounded-full shadow-2xl shadow-primary/30 transition-transform hover:scale-105" asChild>
                <Link href="/dashboard">Get Started Instantly</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-12 text-xl rounded-full border-2 bg-white" asChild>
                <Link href="#features">Explore Features</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-white relative">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl mb-4 font-headline font-bold">Everything you need to excel</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Our AI-first approach transforms static reading into a dynamic conversation.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: <BrainCircuit className="h-10 w-10 text-primary" />,
                  title: "AI Question Generation",
                  description: "Automatically create MCQs, short answers, and true/false questions from any uploaded text."
                },
                {
                  icon: <CheckCircle2 className="h-10 w-10 text-primary" />,
                  title: "Semantic Evaluation",
                  description: "Our AI understands meaning, checking if your answer is correct even if you use your own words."
                },
                {
                  icon: <Zap className="h-10 w-10 text-primary" />,
                  title: "Adaptive Learning",
                  description: "Quizzes automatically get harder or easier based on your past performance."
                },
                {
                  icon: <BookOpen className="h-10 w-10 text-primary" />,
                  title: "Reading Level Detection",
                  description: "Analyze the complexity of texts to ensure they are age and grade appropriate."
                },
                {
                  icon: <BarChart3 className="h-10 w-10 text-primary" />,
                  title: "Detailed Analytics",
                  description: "Track progress with comprehensive visual dashboards for students and parents."
                },
                {
                  icon: <Users className="h-10 w-10 text-primary" />,
                  title: "Frictionless Access",
                  description: "Jump straight into learning. Your data is automatically saved to your anonymous session."
                }
              ].map((feature, idx) => (
                <Card key={idx} className="border-2 border-slate-50 shadow-sm hover:shadow-xl transition-all duration-300 bg-background/50 hover:-translate-y-1">
                  <CardContent className="pt-10 pb-10 px-8">
                    <div className="mb-6 p-4 bg-primary/5 w-fit rounded-2xl">{feature.icon}</div>
                    <h3 className="text-2xl mb-4 font-headline font-bold">{feature.title}</h3>
                    <p className="text-muted-foreground text-base leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 bg-primary text-primary-foreground overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
             <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-[150px]"></div>
             <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-[150px]"></div>
          </div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-6xl mb-8 font-headline font-bold leading-tight">Ready to boost your reading skills?</h2>
              <p className="text-xl md:text-2xl opacity-90 mb-12 max-w-2xl mx-auto leading-relaxed">Join thousands of students and educators who are transforming the way we learn from written content.</p>
              <Button size="lg" variant="secondary" className="h-16 px-16 text-xl rounded-full shadow-2xl font-bold" asChild>
                <Link href="/dashboard">Get Started Now</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white py-16 border-t">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="bg-primary/10 p-2 rounded-lg">
              <BrainCircuit className="h-6 w-6 text-primary" />
            </div>
            <span className="font-headline text-2xl font-bold">SmartRead AI</span>
          </div>
          <p className="text-muted-foreground text-sm max-w-xs mx-auto mb-8 leading-relaxed">Empowering students with AI-driven comprehension tools for a smarter learning experience.</p>
          <div className="flex justify-center gap-8 mb-8 text-sm font-medium text-muted-foreground">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-primary transition-colors">Contact Us</Link>
          </div>
          <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest">© {new Date().getFullYear()} SmartRead AI Tutor</p>
        </div>
      </footer>
    </div>
  );
}
