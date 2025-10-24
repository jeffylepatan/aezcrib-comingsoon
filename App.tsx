import React, { useMemo } from 'react';
import CountdownTimer from './components/CountdownTimer';
import AstroBotIcon from './components/AstroBotIcon';
import BackgroundAnimation from './components/BackgroundAnimation';

const SocialLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors duration-300">
        {children}
    </a>
);

const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
);

const YouTubeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 11.75a29 29 0 0 0-.46-5.33z"></path>
        <polygon points="9.75 15.02 15.75 11.75 9.75 8.48 9.75 15.02"></polygon>
    </svg>
);


const App: React.FC = () => {
    const launchDate = useMemo(() => {
        // Target date: January 1, 2026, 9:00 AM
        return new Date('2026-01-01T09:00:00');
    }, []);

    return (
        <div className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
            <BackgroundAnimation />
            
            {/* Background Glows */}
            <div className="absolute top-0 -left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-0 -right-1/4 w-96 h-96 bg-fuchsia-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>

            <main className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-3xl">
                <header className="mb-6">
                    <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                        AezCrib
                    </h1>
                </header>

                <div className="my-8">
                    <AstroBotIcon />
                </div>

                <section className="mb-8">
                    <h2 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-2">Something Awesome is Coming!</h2>
                    <p className="text-slate-400 max-w-xl mx-auto">
                        Your new destination for fun, printable worksheets designed for parents, educators, and creators. Get ready to download incredible resources and watch our showcase videos of them in action!
                    </p>
                </section>

                <CountdownTimer targetDate={launchDate} />
            </main>
            
            <footer className="relative z-10 mt-12 pt-6 border-t border-slate-700/50 w-full max-w-3xl">
                <div className="flex justify-center items-center gap-6">
                    <SocialLink href="https://www.facebook.com/AezCrib">
                        <FacebookIcon />
                    </SocialLink>
                    <SocialLink href="https://www.youtube.com/@aezcrib">
                        <YouTubeIcon />
                    </SocialLink>
                </div>
                <p className="text-center text-slate-500 text-sm mt-4">&copy; {new Date().getFullYear()} AezCrib. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default App;