'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Zap, Shield, BarChart3, Layout } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Spotlight } from '@/components/ui/Spotlight';

export default function LandingPage() {
    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col">

            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-transparent backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                            <Layout className="w-5 h-5 text-black" />
                        </div>
                        <span className="text-xl font-bold text-shining-white">
                            Vertex
                        </span>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link href="/login">
                            <Button variant="ghost" className="text-sm">Log in</Button>
                        </Link>
                        <Link href="/signup">
                            <Button variant="primary" className="text-sm px-4 py-2 h-9">Get Started</Button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="flex-grow pt-32 pb-16 px-4">
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 mb-8">
                            <span className="flex h-2 w-2 rounded-full bg-cyan-500 animate-pulse"></span>
                            <span className="text-sm text-gray-400">v2.0 is now live</span>
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
                    >
                        Manage Tasks with <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                            Modern Speed
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12"
                    >
                        Experience a beautiful, dark-themed workspace designed for focus.
                        Track progress, analyze productivity, and get things done.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4"
                    >
                        <Link href="/signup">
                            <Button className="h-12 px-8 text-lg group">
                                Start for free
                                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link href="/login">
                            <Button variant="secondary" className="h-12 px-8 text-lg">
                                View Demo
                            </Button>
                        </Link>
                    </motion.div>

                    {/* Features Grid */}
                    <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Zap className="w-6 h-6 text-cyan-400" />}
                            title="Lightning Fast"
                            description="Built on Next.js 14 for instant page loads and smooth interactions."
                        />
                        <FeatureCard
                            icon={<Shield className="w-6 h-6 text-purple-400" />}
                            title="Secure by Default"
                            description="Enterprise-grade security with encrypted data and secure authentication."
                        />
                        <FeatureCard
                            icon={<BarChart3 className="w-6 h-6 text-blue-400" />}
                            title="Analytics"
                            description="Visualize your productivity with interactive charts and progress tracking."
                        />
                    </div>
                </div>
            </main>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
    return (
        <Card spotlight className="text-left p-8 group hover:bg-white/5 transition-colors">
            <div className="mb-4 p-3 bg-white/5 rounded-xl w-fit group-hover:bg-white/10 transition-colors">
                {icon}
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-100">{title}</h3>
            <p className="text-gray-400 leading-relaxed">
                {description}
            </p>
        </Card>
    );
}
