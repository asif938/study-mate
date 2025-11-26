import { useEffect, useState } from 'react';
import api from '../services/api';
import PartnerCard from '../components/PartnerCard';
import Loader from '../components/Loader';

const FindPartners = () => {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [studyMode, setStudyMode] = useState('all');
  const [sort, setSort] = useState('expDesc');

  const fetchPartners = async (params = {}) => {
    try {
      setLoading(true);
      setError('');
      const { data } = await api.get('/partners', {
        params: {
          search,
          studyMode,
          sort,
          ...params,
        },
      });
      setPartners(data);
    } catch (err) {
      setError('Unable to load study partners. Please try again shortly.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPartners();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sort, studyMode]);

  const handleSearch = (event) => {
    event.preventDefault();
    fetchPartners({ search });
  };

  const toggleExperienceSort = () => {
    setSort((prev) => (prev === 'expDesc' ? 'expAsc' : 'expDesc'));
  };

  return (
    <section className="bg-gray-50 px-4 py-16 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600 dark:text-blue-300">
            Find Partners
          </p>
          <h1 className="mt-3 text-4xl font-bold text-gray-900 dark:text-white">
            Search, sort and connect in seconds
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Filter by subject, study mode, or experience level. Every profile is powered by real
            student data from MongoDB.
          </p>
        </div>

        <div className="mt-10 grid gap-4 rounded-3xl border border-gray-100 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-900 md:grid-cols-3">
          <button
            type="button"
            onClick={toggleExperienceSort}
            className="flex items-center justify-between rounded-2xl border border-gray-200 px-4 py-3 font-semibold text-gray-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-200"
          >
            Sort by Experience
            <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
              {sort === 'expDesc' ? 'Expert to Beginner' : 'Beginner to Expert'}
            </span>
          </button>

          <select
            value={studyMode}
            onChange={(event) => setStudyMode(event.target.value)}
            className="rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-700 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-gray-200"
          >
            <option value="all">Any Study Mode</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <form onSubmit={handleSearch} className="flex gap-3">
            <input
              type="text"
              placeholder="Search by subject or name"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-700 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-gray-200"
            />
            <button
              type="submit"
              className="rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Search
            </button>
          </form>
        </div>

        <div className="mt-10">
          {loading && <Loader />}
          {error && <p className="text-center text-red-500">{error}</p>}
          {!loading && !error && partners.length === 0 && (
            <p className="rounded-2xl bg-white p-8 text-center text-gray-600 shadow dark:bg-gray-900 dark:text-gray-300">
              No study partners found. Try updating your filters.
            </p>
          )}

          {!loading && !error && partners.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {partners.map((partner) => (
                <PartnerCard key={partner._id} partner={partner} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FindPartners;
