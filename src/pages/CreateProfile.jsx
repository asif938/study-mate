import { useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import api from '../services/api';
import { useAuth } from '../hooks/useAuth';

const initialForm = {
  name: '',
  profileImage: '',
  subject: '',
  studyMode: 'Online',
  availabilityTime: '',
  location: '',
  experienceLevel: 'Beginner',
  rating: 0,
  partnerCount: 0,
  skills: '',
  description: '',
};

const CreateProfile = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!user?.email) {
      toast.error('You must be logged in to create a profile.');
      return;
    }

    const payload = {
      ...formData,
      skills: formData.skills
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean),
      email: user.email,
      rating: Number(formData.rating) || 0,
      partnerCount: Number(formData.partnerCount) || 0,
    };

    try {
      setSubmitting(true);
      await api.post('/partners', payload);
      toast.success('Profile created successfully!');
      setFormData(initialForm);
      navigate('/find-partners');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create profile.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-gray-50 px-4 py-16 dark:bg-gray-950">
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-8 shadow-2xl dark:bg-gray-900">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600 dark:text-blue-300">
            Create Partner Profile
          </p>
          <h1 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
            Share your learning style with StudyMate
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Fill out the details below so that other students can discover your expertise and match
            instantly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 grid gap-6 md:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">Full Name*</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Profile Image URL*
            </label>
            <input
              type="url"
              name="profileImage"
              required
              value={formData.profileImage}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">Subject*</label>
            <input
              type="text"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              placeholder="Mathematics, English, Programming..."
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Study Mode*
            </label>
            <select
              name="studyMode"
              value={formData.studyMode}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            >
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Availability Time*
            </label>
            <input
              type="text"
              name="availabilityTime"
              required
              value={formData.availabilityTime}
              onChange={handleChange}
              placeholder="Evening 6–9 PM"
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">Location*</label>
            <input
              type="text"
              name="location"
              required
              value={formData.location}
              onChange={handleChange}
              placeholder="City, Country"
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Experience Level*
            </label>
            <select
              name="experienceLevel"
              value={formData.experienceLevel}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Expert">Expert</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">Rating</label>
            <input
              type="number"
              name="rating"
              min="0"
              max="5"
              step="0.1"
              value={formData.rating}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Partner Count
            </label>
            <input
              type="number"
              name="partnerCount"
              min="0"
              value={formData.partnerCount}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-gray-100 px-4 py-3 text-gray-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Subjects & Skills (comma separated)
            </label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="Algebra, Public Speaking, UX Research..."
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-200">
              Short Bio / Study Preferences
            </label>
            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
              placeholder="Share your study style, current goals, and what you expect from a partner."
            ></textarea>
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-2xl bg-blue-600 px-6 py-4 text-lg font-semibold text-white shadow-lg transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? 'Creating profile...' : 'Create Profile'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CreateProfile;
