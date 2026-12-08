import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { Header } from "./components/header/Header";
import Footer from "./components/footer/Footer";
import { useEffect, useState } from "react";
import { AuthProvider } from "./context/AuthContext";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AIChatbot from "./components/chatbot/AIChatbot";

export function Layout({ children }: { children: React.ReactNode }) {
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowBackToTop(true);
            } else {
                setShowBackToTop(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <html lang="en">
            <head>
                <meta charSet="UTF-8" />
                <link rel="icon" href="/favicon.ico" sizes="48x48" />
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
                <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
                <link rel="manifest" href="/site.webmanifest" />
                <meta name="theme-color" content="#0A66C2" />
                <link href="/src/index.css" rel="stylesheet" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>IT.JOB - Việc làm IT cho Developer &quot;Chất&quot; </title>
                <Meta />
                <Links />
            </head>
            <body className="flex flex-col min-h-screen">
                <AuthProvider>
                    <Header />
                    <main className="flex-1">
                        {children}
                    </main>
                    <Footer />
                    {/* Back to Top Button */}
                    <AnimatePresence>
                        {showBackToTop && (
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 20 }}
                                transition={{ duration: 0.2 }}
                                onClick={scrollToTop}
                                className="fixed bottom-28 right-8 z-50 p-3 rounded-full bg-primary text-primary-foreground shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                                aria-label="Back to top"
                            >
                                <ArrowUp size={24} />
                            </motion.button>
                        )}
                    </AnimatePresence>

                    {/* AI Chatbot */}
                    <AIChatbot />

                    <ScrollRestoration />
                    <Scripts />
                </AuthProvider>
            </body>
        </html>
    );
}

export default function Root() {
    return <Outlet />;
}
