import { Component, createSignal } from 'solid-js';
import { A } from '@solidjs/router';
import api from '../api';

const ForgotPassword: Component = () => {
    const [email, setEmail] = createSignal('');
    const [message, setMessage] = createSignal('');
    const [error, setError] = createSignal('');

    const handleSubmit = async (e: Event) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            const response = await api.post('/forgot-password', { email: email() });
            setMessage(response.data.message);
        } catch (err: any) {
            console.error("Forgot Password failed", err);
            setError(err.response?.data?.message || 'Request failed.');
        }
    };

    return (
        <div class="min-h-screen flex items-center justify-center bg-slate-900 relative overflow-hidden">
            <div class="glass p-8 md:p-12 rounded-2xl w-full max-w-md relative z-10 shadow-2xl">
                <div class="text-center mb-8">
                    <h2 class="text-2xl font-bold mb-2">Reset Password</h2>
                    <p class="text-slate-400">Enter your email to receive reset instructions</p>
                    {message() && (
                        <div class="mt-4 p-3 bg-green-500/20 text-green-300 rounded-lg text-sm border border-green-500/30">
                            {message()}
                        </div>
                    )}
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

                    <button type="submit" class="w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold shadow-lg transition transform active:scale-95">
                        Send Reset Link
                    </button>
                </form>

                <div class="mt-8 text-center text-sm">
                    <A href="/login" class="text-slate-400 hover:text-white flex items-center justify-center gap-2 transition">
                        <span>←</span> Back to Login
                    </A>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;
