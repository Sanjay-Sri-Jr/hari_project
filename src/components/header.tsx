'use client';

import Logo from '@/components/logo';

export default function Header() {
  return (
    <header className="p-4 border-b border-border/40">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Logo className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-headline font-bold text-foreground">
            ResumeSage AI
          </h1>
        </div>
      </div>
    </header>
  );
}
