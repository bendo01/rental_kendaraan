import { Component } from 'solid-js';
import { A } from '@solidjs/router';

const Home: Component = () => {
    return (
        <div class="min-h-screen flex flex-col">
            {/* Navbar (Static for now) */}
            <nav class="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
                <div class="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                    RentalKuy
                </div>
                <div class="space-x-4">
                    <A href="/login" class="px-4 py-2 hover:text-indigo-400 transition">Login</A>
                    <A href="/register" class="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-full transition text-white">Get Started</A>
                </div>
            </nav>

            {/* Hero Section */}
            <main class="flex-grow flex items-center justify-center relative overflow-hidden">
                {/* Background Decoration */}
                <div class="absolute top-[-10%] right-[-5%] w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div class="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                <div class="container mx-auto px-6 relative z-10 text-center">
                    <h1 class="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                        Explore the World <br />
                        <span class="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                            On Your Terms
                        </span>
                    </h1>
                    <p class="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
                        Premium vehicles for every journey. From city cruisers to mountain explorers, find your perfect ride with RentalKuy.
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4 justify-center">
                        <A href="/dashboard" class="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold text-lg hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 transition transform hover:-translate-y-1">
                            Browse Fleet
                        </A>
                        <A href="/about" class="px-8 py-3 glass rounded-full font-semibold text-lg hover:bg-white/20 transition">
                            Learn More
                        </A>
                    </div>
                </div>
            </main>

            <footer class="glass py-6 text-center text-slate-400 text-sm">
                &copy; {new Date().getFullYear()} RentalKuy. All rights reserved.
            </footer>
        </div>
    );
};

export default Home;
