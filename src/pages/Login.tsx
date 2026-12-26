import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { login } from '../services/authService';
import { useAuthStore } from '../store/authStore';
import { validateLogin } from '../utils/validation';

function Login() {
    const signIn = useAuthStore((state) => state.signIn);
    const navigate = useNavigate();
    const location = useLocation();
    const from = (location.state as { from?: string } | null)?.from ?? '/tasks';

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [touched, setTouched] = useState({ username: false, password: false });
    const [submitting, setSubmitting] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);

    const errors = validateLogin(username, password);
    const isValid = Object.keys(errors).length === 0;

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!isValid) return;

        setSubmitting(true);
        setServerError(null);
        try {
            const response = await login({ username, password });
            signIn(response);
            navigate(from, { replace: true });
        } catch (err) {
            setServerError(err instanceof Error ? err.message : 'Login failed');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-5">
                <h1 className="h3 mb-3">Log in</h1>
                <p className="text-muted small">Demo accounts: admin / admin123 or student / student123</p>

                {serverError && (
                    <div className="alert alert-danger" role="alert">{serverError}</div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">Username</label>
                        <input
                            id="username"
                            type="text"
                            autoComplete="username"
                            value={username}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
                            onBlur={() => setTouched((t) => ({ ...t, username: true }))}
                            className={`form-control${touched.username && errors.username ? ' is-invalid' : ''}`}
                            aria-invalid={touched.username && errors.username ? 'true' : 'false'}
                            aria-describedby={touched.username && errors.username ? 'username-error' : undefined}
                        />
                        {touched.username && errors.username && (
                            <div id="username-error" className="invalid-feedback">{errors.username}</div>
                        )}
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
                            className={`form-control${touched.password && errors.password ? ' is-invalid' : ''}`}
                            aria-invalid={touched.password && errors.password ? 'true' : 'false'}
                            aria-describedby={touched.password && errors.password ? 'password-error' : undefined}
                        />
                        {touched.password && errors.password && (
                            <div id="password-error" className="invalid-feedback">{errors.password}</div>
                        )}
                    </div>

                    <button type="submit" className="btn btn-primary w-100" disabled={!isValid || submitting}>
                        {submitting ? 'Logging in...' : 'Log in'}
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Login;