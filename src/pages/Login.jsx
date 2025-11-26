import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { FaGoogle } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';

const Login = () => {
  const { login, googleLogin } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || location.state?.from || '/';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(formData.email, formData.password);
      toast.success('Welcome back!');
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message || 'Login failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    try {
      setSubmitting(true);
      await googleLogin();
      toast.success('Login successful!');
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message || 'Google login failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    toast.info('Password reset will be available after evaluation.');
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-16 dark:bg-gray-950">
      <div className="grid w-full max-w-5xl gap-10 rounded-3xl bg-white p-8 shadow-2xl dark:bg-gray-900 md:grid-cols-2">
        <div className="hidden rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-10 text-white md:flex md:flex-col md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em]">Welcome back</p>
            <h2 className="mt-4 text-3xl font-bold">Log back in and continue building momentum</h2>
            <p className="mt-4 text-blue-100">
              Keep your study streak alive with instant access to partners, requests, and shared
              study plans.
            </p>
          </div>
          <ul className="space-y-3 text-sm text-blue-50">
            <li>• Access your partner dashboard</li>
            <li>• Send or manage new partner requests</li>
            <li>• Track study sessions without losing progress</li>
          </ul>
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Login to StudyMate</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Don’t have an account?{' '}
            <Link to="/register" className="font-semibold text-blue-600">
              Register here
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label htmlFor="email" className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                Email*
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-gray-700 dark:text-gray-200"
                >
                  Password*
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-sm font-semibold text-blue-600 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <input
                type="password"
                id="password"
                name="password"
                required
                value={formData.password}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
                placeholder="••••••"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-2xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
            <span className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
            or continue with
            <span className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
          </div>

          <button
            type="button"
            onClick={handleGoogle}
            disabled={submitting}
            className="flex w-full items-center justify-center gap-3 rounded-2xl border border-gray-200 px-4 py-3 font-semibold text-gray-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-200"
          >
            <FaGoogle /> Continue with Google
          </button>
        </div>
      </div>
    </section>
  );
};

export default Login;
