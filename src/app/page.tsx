import { GraduationCap } from 'lucide-react';
import { AuthForm } from '@/components/auth/auth-form';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 relative overflow-hidden bg-gray-50 dark:bg-gray-950">
      <div className="absolute inset-0 bg-grid-slate-200/[0.4] dark:bg-grid-slate-800/[0.2] [mask-image:linear-gradient(to_bottom,white_5%,transparent_90%)]"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
      
      <div className="relative z-10 flex flex-col items-center space-y-6">
        <div className="flex items-center space-x-3 text-primary">
          <GraduationCap className="h-12 w-12" />
          <h1 className="font-headline text-5xl font-bold tracking-tighter">
            TutorAI
          </h1>
        </div>
        <p className="text-muted-foreground max-w-md text-center text-lg">
          Your personal AI-driven partner for a smarter, more effective learning journey.
        </p>

        <AuthForm />
      </div>
    </main>
  );
}
