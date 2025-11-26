import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { FaGoogle } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';

const initialState = {
  name: '',
  email: '',
  photoURL: '',
  password: '',
};

const Register = () => {
  const { register, googleLogin } = useAuth();
  const [formData, setFormData] = useState(initialState);
  const [formErrors, setFormErrors] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || location.state?.from || '/';

  const validatePassword = (password) => {
    if (password.length < 6) {
      return 'Password must be at least 6 characters long.';
    }
    if (!/[A-Z]/.test(password)) {
      return 'Password must include at least one uppercase letter.';
    }
    if (!/[a-z]/.test(password)) {
      return 'Password must include at least one lowercase letter.';
    }
    return '';
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'password') {
      setFormErrors(validatePassword(value));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const passwordError = validatePassword(formData.password);
    if (passwordError) {
      setFormErrors(passwordError);
      return;
    }

    try {
      setSubmitting(true);
      await register(formData.name, formData.email, formData.password, formData.photoURL);
      toast.success('Registration successful!');
      setFormData(initialState);
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    try {
      setSubmitting(true);
      await googleLogin();
      toast.success('Account created!');
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error.message || 'Google sign-in failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-16 dark:bg-gray-950">
      <div className="grid w-full max-w-5xl gap-10 rounded-3xl bg-white p-8 shadow-2xl dark:bg-gray-900 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create your account</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-300">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-blue-600">
              Login here
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div>
              <label htmlFor="name" className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                Full Name*
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
                placeholder="Alex Morgan"
              />
            </div>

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
              <label
                htmlFor="photoURL"
                className="text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                Photo URL
              </label>
              <input
                type="url"
                id="photoURL"
                name="photoURL"
                value={formData.photoURL}
                onChange={handleChange}
                placeholder="https://your-photo"
                className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                Password*
              </label>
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
              {formErrors && <p className="mt-2 text-sm text-red-500">{formErrors}</p>}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-2xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? 'Creating account...' : 'Register'}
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

        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-10 text-white">
          <p className="text-sm uppercase tracking-[0.35em]">Why StudyMate</p>
          <h2 className="mt-4 text-3xl font-bold">Real students. Real accountability.</h2>
          <p className="mt-4 text-blue-100">
            Your personalized StudyMate profile lets others know exactly how you learn best—making
            every partnership purposeful.
          </p>

          <div className="mt-10 space-y-4 text-sm text-blue-50">
            <p>• Match instantly with peers who share your goals</p>
            <p>• Showcase subjects, study mode, and experience</p>
            <p>• Track requests from a single connections dashboard</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
