
"use client";

import { useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  TrendingUp, 
  Calendar, 
  LayoutDashboard, 
  LogOut, 
  Settings, 
  Award, 
  Loader2, 
  Menu, 
  Plus,
  PencilLine,
  Timer,
  Library,
  Bot,
  BookOpenText,
  Users,
  Trophy,
  Sparkles,
  AlertCircle
} from "lucide-react";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useUser, useAuth, useCollection, useDoc } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useIsMobile } from "@/hooks/use-mobile";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function DashboardPage() {
  const router = useRouter();
  const pathname = usePathname();
  const { auth, firestore } = useAuth();
  const { user, loading: userLoading } = useUser();
  const isMobile = useIsMobile();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const userProfileRef = useMemo(() => {
    if (!user) return null;
    return `users/${user.uid}`;
  }, [user]);

  const { data: profile } = useDoc(userProfileRef);

  const sessionsCollection = useMemo(() => {
    if (!firestore || !user || user.uid.startsWith('guest-')) return null;
    return query(
      collection(firestore, 'users', user.uid, 'sessions'), 
      orderBy('timestamp', 'desc'),
      limit(20)
    );
  }, [firestore, user]);

  const { data: sessions, loading: sessionsLoading, error: sessionsError } = useCollection(sessionsCollection);

  const completedSessions = useMemo(() => {
    return sessions?.filter(s => !!s.results) || [];
  }, [sessions]);

  const recentSessions = useMemo(() => completedSessions.slice(0, 3), [completedSessions]);
  
  const avgScore = useMemo(() => {
    if (!completedSessions.length) return 0;
    return Math.round(completedSessions.reduce((acc, s) => acc + (s.results?.score || 0), 0) / completedSessions.length);
  }, [completedSessions]);

  const chartData = useMemo(() => {
    if (!completedSessions.length) return [];
    return [...completedSessions].reverse().map(s => ({
      name: new Date(s.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' }),
      score: s.results?.score || 0
    }));
  }, [completedSessions]);

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/');
    }
  };

  const NavItem = ({ href, icon: Icon, label }: { href: string, icon: any, label: string }) => {
    const active = pathname === href;
    return (
      <Link 
        href={href} 
        className={cn(
          "flex items-center gap-3 px-3 py-3 rounded-xl border transition-all duration-200 group mb-2 bg-white",
          active 
            ? "border-primary bg-primary/5 text-primary shadow-sm" 
            : "border-transparent text-muted-foreground hover:bg-accent/5 hover:text-foreground"
        )}
      >
        <div className={cn(
          "h-4 w-4 rounded-full border-2 flex items-center justify-center shrink-0",
          active ? "border-primary bg-primary" : "border-muted group-hover:border-primary/50"
        )}>
          {active && <div className="h-1.5 w-1.5 rounded-full bg-white" />}
        </div>
        <Icon className="h-4 w-4" />
        <span className="font-medium text-sm">{label}</span>
      </Link>
    );
  };

  const NavContent = (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="flex items-center gap-2 mb-8 px-3 pt-4">
        <div className="bg-primary p-2 rounded-lg">
          <Bot className="h-5 w-5 text-white" />
        </div>
        <span className="font-headline font-bold text-lg text-primary">SmartRead AI</span>
      </div>
      
      <nav className="flex-1 px-1">
        <NavItem href="/quiz/new" icon={PencilLine} label="Take Quiz" />
        <NavItem href="/quiz/speed" icon={Timer} label="Speed Quiz" />
        <NavItem href="/study/flashcards" icon={Library} label="Flashcards" />
        <NavItem href="/study/tutor" icon={Bot} label="AI Tutor" />
        <NavItem href="/study/guide" icon={BookOpenText} label="Study Guide" />
        <NavItem href="/parent" icon={Users} label="Parent Portal" />
        <NavItem href="/achievements" icon={Trophy} label="Achievements" />
        <NavItem href="/dashboard" icon={LayoutDashboard} label="Dashboard" />
        
        <div className="mt-4 pt-4 border-t px-3">
          <p className="text-[10px] font-bold text-muted-foreground uppercase mb-4 tracking-wider">Account</p>
          <Link href="/settings" className={cn(
            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors",
            pathname === '/settings' ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent/5 hover:text-foreground"
          )}>
            <Settings className="h-4 w-4" /> Settings
          </Link>
        </div>
      </nav>

      <div className="pt-6 border-t mt-6 pb-6 px-1">
        <Button variant="ghost" className="w-full justify-start gap-3 px-3 text-muted-foreground hover:text-destructive" onClick={handleLogout}>
          <LogOut className="h-4 w-4" /> Reset Session
        </Button>
      </div>
    </div>
  );

  if (userLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="text-sm font-bold text-primary animate-pulse">Initializing Smart Session...</p>
        </div>
      </div>
    );
  }

  const isMockSession = user?.uid?.startsWith('guest-');

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {!isMobile && (
        <aside className="w-64 border-r bg-white p-4 flex flex-col shrink-0 sticky top-0 h-screen">
          {NavContent}
        </aside>
      )}

      {isMobile && (
        <header className="bg-white border-b p-4 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary" />
            <span className="font-headline font-bold text-sm text-primary">SmartRead AI</span>
          </div>
          <Sheet open={isSidebarOpen} onOpenChange={setIsSidebarOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-4">
              <SheetHeader>
                <SheetTitle>Navigation Menu</SheetTitle>
                <SheetDescription>Access your study tools and history</SheetDescription>
              </SheetHeader>
              {NavContent}
            </SheetContent>
          </Sheet>
        </header>
      )}

      <main className="flex-1 p-4 md:p-10 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {isMockSession && (
            <Alert className="mb-6 bg-amber-50 border-amber-200 text-amber-800">
              <AlertCircle className="h-4 w-4 text-amber-600" />
              <AlertTitle className="font-bold">Limited Session (Auth Blocked)</AlertTitle>
              <AlertDescription className="text-sm">
                Firebase Anonymous Sign-in is disabled. You can use AI features, but your data will not be saved to the database. 
                <Link href="https://console.firebase.cloud.google.com/project/ramiyaa-ff272/authentication/providers" target="_blank" className="font-bold underline ml-1">
                  Enable Anonymous Auth here
                </Link>.
              </AlertDescription>
            </Alert>
          )}

          <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-headline mb-1">Welcome, {profile?.name || 'Learner'}!</h1>
              <div className="flex items-center gap-2 text-primary font-bold text-xs bg-primary/5 px-3 py-1 rounded-full w-fit">
                <Sparkles className="h-3 w-3" />
                <span>AI-Powered Guest Session Active</span>
              </div>
            </div>
            <Button size="lg" className="rounded-full gap-2 w-full md:w-auto shadow-lg hover:shadow-primary/20 transition-all" asChild>
              <Link href="/quiz/new">
                <Plus className="h-4 w-4" />
                Start New Reading
              </Link>
            </Button>
          </header>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
            {[
              { label: 'Avg. Score', value: `${avgScore}%`, icon: Award, color: 'bg-blue-100 text-blue-600' },
              { label: 'Quizzes', value: completedSessions.length, icon: TrendingUp, color: 'bg-green-100 text-green-600' },
              { label: 'Session', value: isMockSession ? 'Offline' : 'Online', icon: BookOpen, color: 'bg-purple-100 text-purple-600', hideOnMobile: true },
              { label: 'Last Activity', value: completedSessions[0] ? new Date(completedSessions[0].timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' }) : 'Today', icon: Calendar, color: 'bg-orange-100 text-orange-600' }
            ].map((stat, i) => (
              <Card key={i} className={cn("shadow-sm hover:shadow-md transition-shadow", stat.hideOnMobile && "hidden md:block")}>
                <CardContent className="pt-4 md:pt-6 p-4">
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-2 md:gap-4 text-center md:text-left">
                    <div className={cn("p-2 md:p-3 rounded-full", stat.color)}>
                      <stat.icon className="h-4 w-4 md:h-6 md:w-6" />
                    </div>
                    <div>
                      <p className="text-[10px] md:text-sm font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                      {sessionsLoading ? <Skeleton className="h-6 w-12" /> : <h3 className="text-lg md:text-2xl font-bold">{stat.value}</h3>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            <Card className="lg:col-span-2 shadow-md border-none bg-white">
              <CardHeader>
                <CardTitle className="font-headline text-lg md:text-xl">Your Progress</CardTitle>
                <CardDescription>Reading comprehension mastery tracking.</CardDescription>
              </CardHeader>
              <CardContent className="h-[250px] md:h-[300px] pt-4">
                {sessionsLoading ? (
                  <div className="h-full flex flex-col gap-4">
                    <Skeleton className="h-full w-full" />
                  </div>
                ) : completedSessions.length > 0 ? (
                  <div className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis dataKey="name" fontSize={10} tickMargin={10} stroke="#64748B" fontWeight="bold" />
                        <YAxis domain={[0, 100]} fontSize={10} stroke="#64748B" fontWeight="bold" />
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                          cursor={{ fill: 'hsl(var(--primary) / 0.05)' }}
                        />
                        <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-muted-foreground text-sm border-4 border-dashed rounded-3xl p-8 bg-slate-50/50">
                    <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                      <BookOpen className="h-10 w-10 text-primary opacity-40" />
                    </div>
                    <p className="font-bold text-lg text-slate-900 mb-2">No data yet</p>
                    <p className="text-center mb-6">Take your first AI-generated quiz to start tracking your reading growth!</p>
                    <Button asChild className="rounded-full">
                      <Link href="/quiz/new">Take First Quiz</Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="shadow-md border-none bg-white">
              <CardHeader>
                <CardTitle className="font-headline text-lg md:text-xl">Recent History</CardTitle>
                <CardDescription>Your latest quiz performances.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {sessionsLoading ? (
                  Array(3).fill(0).map((_, i) => (
                    <div key={i} className="space-y-2">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-2 w-3/4" />
                    </div>
                  ))
                ) : recentSessions.length > 0 ? (
                  recentSessions.map((session) => (
                    <Link key={session.id} href={`/quiz/${session.id}/results`} className="block group">
                      <div className="space-y-2 p-3 rounded-xl hover:bg-slate-50 transition-colors border-2 border-transparent hover:border-primary/10">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-bold truncate max-w-[150px] group-hover:text-primary transition-colors">{session.title}</p>
                          <span className="text-xs font-bold text-primary">{session.results?.score || 0}%</span>
                        </div>
                        <Progress value={session.results?.score || 0} className="h-1.5 md:h-2" />
                        <div className="flex items-center justify-between text-[10px] text-muted-foreground font-bold">
                          <span>{new Date(session.timestamp).toLocaleDateString()}</span>
                          <span className="uppercase">{session.questions.multipleChoiceQuestions.length + session.questions.shortAnswerQuestions.length} Questions</span>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <div className="text-center py-10 space-y-4">
                    <p className="text-sm text-muted-foreground font-medium">No recent activity found.</p>
                  </div>
                )}
                <Button variant="outline" className="w-full text-xs font-bold rounded-full" onClick={() => window.location.reload()}>
                  Refresh Data
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
