import { Component, createSignal } from 'solid-js';
import { A, useNavigate } from '@solidjs/router';
import api from '../api';

const Register: Component = () => {
    const [name, setName] = createSignal('');
    const [email, setEmail] = createSignal('');
    const [password, setPassword] = createSignal('');
    const [confirmPassword, setConfirmPassword] = createSignal('');
    const [error, setError] = createSignal('');
    const navigate = useNavigate();

    const handleSubmit = async (e: Event) => {
        e.preventDefault();
        setError('');

        if (password() !== confirmPassword()) {
            setError("Passwords do not match");
            return;
        }

        try {
            const response = await api.post('/register', {
                name: name(),
                email: email(),
                password: password(),
                password_confirmation: confirmPassword(),
            });

            localStorage.setItem('token', response.data.access_token);
            localStorage.setItem('user', JSON.stringify(response.data.user));

            navigate('/');
        } catch (err: any) {
            console.error("Register failed", err);
            setError(err.response?.data?.message || 'Registration failed.');
        }
    };

    return (
        <div class="min-h-screen flex items-center justify-center bg-slate-900 relative overflow-hidden">
            {/* Background Gradients */}
            <div class="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div class="absolute bottom-1/3 left-1/3 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl"></div>
                <div class="absolute top-1/4 right-0 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl"></div>
            </div>

            <div class="glass p-8 md:p-12 rounded-2xl w-full max-w-md relative z-10 shadow-2xl">
                <div class="text-center mb-8">
                    <h2 class="text-3xl font-bold mb-2">Create Account</h2>
                    <p class="text-slate-400">Join RentalKuy for premium access</p>
                    {error() && (
                        <div class="mt-4 p-3 bg-red-500/20 text-red-300 rounded-lg text-sm border border-red-500/30">
                            {error()}
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit} class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                        <input
                            type="text"
                            value={name()}
                            onInput={(e) => setName(e.currentTarget.value)}
                            class="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                            placeholder="John Doe"
                            required
                        />
                    </div>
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
                        <label class="block text-sm font-medium text-slate-300 mb-2">Password</label>
                        <input
                            type="password"
                            value={password()}
                            onInput={(e) => setPassword(e.currentTarget.value)}
                            class="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                            placeholder="••••••••"
                            required
                        />
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-slate-300 mb-2">Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword()}
                            onInput={(e) => setConfirmPassword(e.currentTarget.value)}
                            class="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <div class="pt-2">
                        <button type="submit" class="w-full py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 rounded-lg text-white font-semibold shadow-lg transition transform active:scale-95">
                            Sign Up
                        </button>
                    </div>
                </form>

                <div class="mt-8 text-center text-sm text-slate-400">
                    Already have an account? <A href="/login" class="text-indigo-400 hover:text-indigo-300 font-medium">Log in</A>
                </div>
            </div>
        </div>
    );
};

export default Register;
