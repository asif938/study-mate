import { Link, useNavigate } from 'react-router';
import { FaStar, FaMapMarkerAlt, FaBookOpen, FaSignal } from 'react-icons/fa';
import { useAuth } from '../hooks/useAuth';

const experienceVariant = {
  Beginner: 'bg-emerald-100 text-emerald-700',
  Intermediate: 'bg-amber-100 text-amber-700',
  Expert: 'bg-purple-100 text-purple-700',
};

const PartnerCard = ({ partner }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleViewProfile = () => {
    if (!user) {
      navigate('/login', { state: { from: `/partner/${partner._id}` } });
      return;
    }
    navigate(`/partner/${partner._id}`);
  };

  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-900">
      <div className="flex items-center gap-4">
        <img
          src={partner.profileImage}
          alt={partner.name}
          className="h-16 w-16 rounded-2xl object-cover"
        />
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{partner.name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
            <FaBookOpen /> {partner.subject}
          </p>
        </div>
        <span
          className={`ml-auto rounded-full px-3 py-1 text-xs font-semibold ${experienceVariant[partner.experienceLevel] || 'bg-gray-100 text-gray-700'}`}
        >
          {partner.experienceLevel}
        </span>
      </div>

      <div className="mt-6 space-y-3 text-sm text-gray-600 dark:text-gray-300">
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt className="text-blue-500" /> {partner.location}
        </div>
        <div className="flex items-center gap-2">
          <FaSignal className="text-blue-500" /> {partner.studyMode}
        </div>
        <div className="flex items-center gap-2">
          <FaStar className="text-amber-400" /> {partner.rating?.toFixed(1) || '0.0'} ·{' '}
          {partner.partnerCount} partners
        </div>
      </div>

      <button
        onClick={handleViewProfile}
        className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        View Profile
      </button>
    </article>
  );
};

export default PartnerCard;

