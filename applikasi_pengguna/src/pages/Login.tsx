import { Component, createSignal } from 'solid-js';
import { A, useNavigate } from '@solidjs/router';
import api from '../api';

const Login: Component = () => {
    const [email, setEmail] = createSignal('');
    const [password, setPassword] = createSignal('');
    const [error, setError] = createSignal('');
    const navigate = useNavigate();

    const handleSubmit = async (e: Event) => {
        e.preventDefault();
        setError('');
        try {
            const response = await api.post('/login', {
                email: email(),
                password: password(),
            });

            localStorage.setItem('token', response.data.access_token);
            localStorage.setItem('user', JSON.stringify(response.data.user));

            navigate('/');
        } catch (err: any) {
            console.error("Login failed", err);
            setError(err.response?.data?.message || 'Login failed. Please check credentials.');
        }
    };

    return (
        <div class="min-h-screen flex items-center justify-center bg-slate-900 relative overflow-hidden">
            {/* Background Gradients */}
            <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl"></div>
                <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-3xl"></div>
            </div>

            <div class="glass p-8 md:p-12 rounded-2xl w-full max-w-md relative z-10 shadow-2xl">
                <div class="text-center mb-8">
                    <h2 class="text-3xl font-bold mb-2">Welcome Back</h2>
                    <p class="text-slate-400">Sign in to continue your journey</p>
                    {error() && (
                        <div class="mt-4 p-3 bg-red-500/20 text-red-300 rounded-lg text-sm border border-red-500/30">
                            {error()}
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit} class="space-y-6">
                    <div>
                        <label class="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                        <input
                            type="email"
                            value={email()}
                            onInput={(e) => setEmail(e.currentTarget.value)}
                            class="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div>
                        <div class="flex justify-between items-center mb-2">
                            <label class="block text-sm font-medium text-slate-300">Password</label>
                            <A href="/forgot-password" class="text-xs text-indigo-400 hover:text-indigo-300">Forgot Password?</A>
                        </div>
                        <input
                            type="password"
                            value={password()}
                            onInput={(e) => setPassword(e.currentTarget.value)}
                            class="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button type="submit" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold shadow-lg hover:shadow-indigo-500/50 transition transform active:scale-95">
                        Sign In
                    </button>
                </form>

                <div class="mt-8 text-center text-sm text-slate-400">
                    Don't have an account? <A href="/register" class="text-indigo-400 hover:text-indigo-300 font-medium">Create one</A>
                </div>
            </div>
        </div>
    );
};

export default Login;
