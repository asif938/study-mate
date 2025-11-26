import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { toast } from 'react-toastify';
import {
  FaBookOpen,
  FaEnvelope,
  FaMapMarkerAlt,
  FaSignal,
  FaStar,
  FaUserPlus,
} from 'react-icons/fa';
import api from '../services/api';
import Loader from '../components/Loader';
import { useAuth } from '../hooks/useAuth';

const PartnerDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [partner, setPartner] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchPartner = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/partners/${id}`);
        setPartner(data);
      } catch (error) {
        toast.error('Unable to load partner details.');
      } finally {
        setLoading(false);
      }
    };

    fetchPartner();
  }, [id]);

  const handleRequest = async () => {
    if (!user?.email) {
      toast.error('Please login to send a request.');
      return;
    }
    if (!partner?._id) return;

    try {
      setSubmitting(true);
      const payload = {
        partnerId: partner._id,
        partnerName: partner.name,
        partnerImage: partner.profileImage,
        subject: partner.subject,
        studyMode: partner.studyMode,
        experienceLevel: partner.experienceLevel,
        location: partner.location,
        requesterEmail: user.email,
        message,
      };
      const { data } = await api.post('/requests', payload);
      toast.success(data?.message || 'Partner request sent!');
      setMessage('');
      setPartner((prev) => ({ ...prev, partnerCount: prev.partnerCount + 1 }));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to send request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !partner) {
    return <Loader />;
  }

  return (
    <section className="bg-gray-50 px-4 py-16 dark:bg-gray-950">
      <div className="mx-auto max-w-5xl grid gap-10 lg:grid-cols-[2fr,1fr]">
        <article className="rounded-3xl bg-white p-8 shadow-2xl dark:bg-gray-900">
          <div className="flex flex-col gap-8 md:flex-row md:items-center">
            <img
              src={partner.profileImage}
              alt={partner.name}
              className="h-48 w-48 rounded-3xl object-cover shadow-lg"
            />
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-blue-600 dark:text-blue-300">
                Study Partner Profile
              </p>
              <h1 className="mt-2 text-4xl font-bold text-gray-900 dark:text-white">{partner.name}</h1>
              <p className="mt-4 text-gray-600 dark:text-gray-300">{partner.description}</p>
              <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold text-gray-700 dark:text-gray-200">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 dark:bg-blue-500/10">
                  <FaBookOpen /> {partner.subject}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 dark:bg-emerald-500/10">
                  <FaSignal /> {partner.studyMode}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 dark:bg-amber-500/10">
                  <FaStar className="text-amber-400" /> {partner.rating?.toFixed(1)} rating
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 px-4 py-2 dark:bg-purple-500/10">
                  <FaUserPlus /> {partner.partnerCount} partners
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 rounded-2xl border border-gray-100 p-6 dark:border-gray-800">
            <div className="flex items-center gap-4 text-gray-700 dark:text-gray-200">
              <FaMapMarkerAlt className="text-blue-500" />
              <div>
                <p className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  Location
                </p>
                <p className="text-lg font-semibold">{partner.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-gray-700 dark:text-gray-200">
              <FaSignal className="text-blue-500" />
              <div>
                <p className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  Availability
                </p>
                <p className="text-lg font-semibold">{partner.availabilityTime}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-gray-700 dark:text-gray-200">
              <FaEnvelope className="text-blue-500" />
              <div>
                <p className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400">
                  Contact Email
                </p>
                <p className="text-lg font-semibold">{partner.email}</p>
              </div>
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-gray-500 dark:text-gray-400">
                Skills & Focus
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {partner.skills?.length
                  ? partner.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold text-gray-700 dark:bg-gray-800 dark:text-gray-200"
                      >
                        {skill}
                      </span>
                    ))
                  : 'No skills provided'}
              </div>
            </div>
          </div>
        </article>

        <aside className="rounded-3xl bg-white p-8 shadow-2xl dark:bg-gray-900">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Send Partner Request</h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            Send a short note to introduce yourself and explain what you hope to achieve together.
          </p>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Hi! I’m preparing for the midterm and looking for a partner in Algebra..."
            className="mt-6 w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
            rows="5"
          ></textarea>
          <button
            type="button"
            onClick={handleRequest}
            disabled={submitting}
            className="mt-6 w-full rounded-2xl bg-blue-600 px-4 py-4 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? 'Sending request...' : 'Send Partner Request'}
          </button>
          <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
            Clicking send will add this request to My Connections and increase this partner’s request
            count.
          </p>
        </aside>
      </div>
    </section>
  );
};

export default PartnerDetails;
