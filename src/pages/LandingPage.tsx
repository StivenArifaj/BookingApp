import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle, Clock, Shield, Star, Users } from 'lucide-react';

const LandingPage: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Navigation */}
            <header className="px-4 lg:px-6 h-14 flex items-center border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
                <Link className="flex items-center justify-center" to="/">
                    <span className="font-bold text-xl">QuickBook Connect</span>
                </Link>
                <nav className="ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-sm font-medium hover:underline underline-offset-4 flex items-center" to="/login">
                        Log In
                    </Link>
                    <Link to="/register">
                        <Button size="sm">Get Started</Button>
                    </Link>
                </nav>
            </header>

            <main className="flex-1">
                {/* Hero Section */}
                <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-white to-gray-100 dark:from-gray-900 dark:to-gray-800">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                                    Booking Made Simple & Professional
                                </h1>
                                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                                    Connect with top-rated professionals or manage your service business with ease. The all-in-one platform for modern scheduling.
                                </p>
                            </div>
                            <div className="space-x-4">
                                <Link to="/register">
                                    <Button size="lg" className="h-11 px-8">Start for Free</Button>
                                </Link>
                                <Link to="/login">
                                    <Button variant="outline" size="lg" className="h-11 px-8">View Demo</Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-gray-900">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-10 sm:px-10 md:gap-16 md:grid-cols-2">
                            <div className="space-y-4">
                                <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
                                    For Clients
                                </div>
                                <h2 className="lg:leading-tighter text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl xl:text-[3.4rem] 2xl:text-[3.75rem]">
                                    Book services in seconds
                                </h2>
                                <Link
                                    className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                                    to="/register"
                                >
                                    Join as Client
                                </Link>
                            </div>
                            <div className="flex flex-col items-start space-y-4">
                                <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm dark:bg-gray-800">
                                    For Providers
                                </div>
                                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed dark:text-gray-400">
                                    Manage your schedule, accept payments, and grow your client base. We handle the admin work so you can focus on your craft.
                                </p>
                                <Link
                                    className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                                    to="/register"
                                >
                                    Join as Provider
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Value Props */}
                <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
                    <div className="container px-4 md:px-6">
                        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="flex flex-col items-center space-y-2 border-gray-200 p-4 rounded-lg bg-white dark:bg-gray-950 shadow-sm">
                                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-full">
                                    <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                                </div>
                                <h3 className="text-xl font-bold">24/7 Booking</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                                    Allow clients to book appointments anytime, anywhere. Never miss a client because you're busy.
                                </p>
                            </div>
                            <div className="flex flex-col items-center space-y-2 border-gray-200 p-4 rounded-lg bg-white dark:bg-gray-950 shadow-sm">
                                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                                    <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
                                </div>
                                <h3 className="text-xl font-bold">Secure Payments</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                                    Integrated payment processing ensures you get paid on time, every time.
                                </p>
                            </div>
                            <div className="flex flex-col items-center space-y-2 border-gray-200 p-4 rounded-lg bg-white dark:bg-gray-950 shadow-sm">
                                <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-full">
                                    <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                                </div>
                                <h3 className="text-xl font-bold">Client Management</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                                    Keep track of client history, preferences, and notes all in one place.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section className="w-full py-12 md:py-24 lg:py-32 border-t">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                                    Ready to transform your business?
                                </h2>
                                <p className="mx-auto max-w-[600px] text-gray-500 md:text-xl/relaxed dark:text-gray-400">
                                    Join thousands of professionals who have streamlined their workflow with QuickBook Connect.
                                </p>
                            </div>
                            <div className="w-full max-w-sm space-y-2">
                                <Link to="/register">
                                    <Button className="w-full" size="lg">Get Started Today</Button>
                                </Link>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    No credit card required for trial.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
                <p className="text-xs text-gray-500 dark:text-gray-400">© 2024 QuickBook Connect. All rights reserved.</p>
                <nav className="sm:ml-auto flex gap-4 sm:gap-6">
                    <Link className="text-xs hover:underline underline-offset-4" to="#">
                        Terms of Service
                    </Link>
                    <Link className="text-xs hover:underline underline-offset-4" to="#">
                        Privacy
                    </Link>
                </nav>
            </footer>
        </div>
    );
};

export default LandingPage;
