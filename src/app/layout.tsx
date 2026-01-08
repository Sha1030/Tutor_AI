
'use client';

import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { useUserRole } from '@/hooks/use-user-role';
import { useEffect } from 'react';
import { FirebaseClientProvider } from '@/firebase/client-provider';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { setRole } = useUserRole();

  useEffect(() => {
    // This is a workaround to ensure the role is initialized from storage on load
    const storedState = localStorage.getItem('user-role-storage');
    if (storedState) {
      try {
        const { state } = JSON.parse(storedState);
        if (state && state.role) {
          setRole(state.role);
        }
      } catch (e) {
        console.error("Failed to parse user role from storage", e);
      }
    }
  }, [setRole]);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>TutorAI - Your Personal AI Learning Assistant</title>
        <meta name="description" content="An AI-driven Intelligent Tutoring System to enhance your learning experience." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Source+Code+Pro:ital,wght@0,400;0,700;1,400;1,700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          {children}
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
