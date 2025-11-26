import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import api from '../services/api';
import PartnerCard from '../components/PartnerCard';
import Loader from '../components/Loader';

const heroSlides = [
  {
    id: 1,
    title: 'Find Your Perfect Study Partner',
    subtitle: 'Match by subject, study style, or location and stay motivated together.',
    cta: 'Find Partners',
    path: '/find-partners',
    image:
      'https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    title: 'Create a Standout Learning Profile',
    subtitle: 'Showcase your strengths and invite peers to collaborate on real projects.',
    cta: 'Create Profile',
    path: '/create-profile',
    image:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    title: 'Build Consistent Learning Habits',
    subtitle: 'Track partner requests, send updates, and keep every study sprint on schedule.',
    cta: 'View Connections',
    path: '/my-connections',
    image:
      'https://images.unsplash.com/photo-1523580842514-8c5ae80d40c2?auto=format&fit=crop&w=1200&q=80',
  },
];

const howItWorks = [
  {
    title: 'Create Your Profile',
    description:
      'Share your strengths, preferred study mode, and weekly availability in just a few clicks.',
    icon: '🧭',
  },
  {
    title: 'Browse Smart Matches',
    description:
      'Use powerful search and sort tools to discover partners by subject, skill level, or city.',
    icon: '🔍',
  },
  {
    title: 'Send Requests & Collaborate',
    description:
      'Chat, share notes, and increase your partner count as you collaborate on real goals.',
    icon: '🤝',
  },
];

const testimonials = [
  {
    name: 'Aisha Rahman',
    subject: 'Mathematics',
    feedback:
      'StudyMate matched me with peers who share the same university schedule. Our weekly sessions boosted my confidence before finals.',
    avatar: 'https://i.ibb.co/3vs4Z1t/student-1.jpg',
  },
  {
    name: 'Liam Chen',
    subject: 'Programming',
    feedback:
      'The partner request flow is so smooth! I love seeing my partner count increase as I collaborate on new projects.',
    avatar: 'https://i.ibb.co/RT6CNHP/student-2.jpg',
  },
  {
    name: 'Sofia Martinez',
    subject: 'Business Analytics',
    feedback:
      'Having the ability to filter by study mode and location means I always find accountability partners nearby.',
    avatar: 'https://i.ibb.co/dWDCx6T/student-3.jpg',
  },
];

const Home = () => {
  const [topPartners, setTopPartners] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTopPartners = async () => {
      try {
        setLoading(true);
        setError('');
        const { data } = await api.get('/partners/top', { params: { limit: 3 } });
        setTopPartners(data);
      } catch (err) {
        setError('Unable to load top study partners right now.');
      } finally {
        setLoading(false);
      }
    };

    fetchTopPartners();
  }, []);

  return (
    <main className="bg-gray-50 pb-16 dark:bg-gray-950">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-indigo-900/70"></div>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="h-[520px]"
        >
          {heroSlides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div
                className="h-full w-full bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="flex h-full items-center bg-black/60">
                  <div className="mx-auto max-w-5xl px-6 text-white">
                    <p className="text-sm uppercase tracking-[0.35em] text-blue-200">
                      StudyMate Platform
                    </p>
                    <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
                      {slide.title}
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg text-blue-100">{slide.subtitle}</p>
                    <div className="mt-8 flex flex-wrap gap-4">
                      <Link
                        to={slide.path}
                        className="rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-lg transition hover:-translate-y-1"
                      >
                        {slide.cta}
                      </Link>
                      <Link
                        to="/find-partners"
                        className="rounded-2xl border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                      >
                        Explore Partners
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="mx-auto mt-16 max-w-6xl px-4">
        <div className="flex flex-col gap-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600 dark:text-blue-300">
            Top Study Partners
          </p>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            High-rated collaborators ready to learn with you
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            These community-picked partners maintain stellar ratings and consistent availability.
            Connect instantly—no endless scrolling required.
          </p>
        </div>

        {loading && <Loader />}
        {error && <p className="mt-6 text-center text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topPartners.length > 0 ? (
              topPartners.map((partner) => <PartnerCard key={partner._id} partner={partner} />)
            ) : (
              <p className="col-span-full text-center text-gray-600 dark:text-gray-300">
                No featured partners yet. Be the first to{' '}
                <Link to="/create-profile" className="text-blue-600 underline">
                  create a profile
                </Link>
                .
              </p>
            )}
          </div>
        )}
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4">
        <div className="rounded-3xl bg-white p-10 shadow-2xl shadow-blue-100/50 dark:bg-gray-900 dark:shadow-none">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600 dark:text-blue-300">
              How It Works
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
              Collaborate in three simple steps
            </h2>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              StudyMate combines smart profiles, powerful filtering, and seamless requests to help
              you pair up with accountable study partners faster.
            </p>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {howItWorks.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-gray-100 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-gray-800 dark:bg-gray-950"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl dark:bg-blue-500/10">
                  {item.icon}
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-gray-600 dark:text-gray-300">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-4">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600 dark:text-blue-300">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
            What learners are saying
          </h2>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Real stories from students who upgraded their learning routines with StudyMate.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-3xl border border-gray-100 bg-white p-6 shadow-lg dark:border-gray-800 dark:bg-gray-900"
            >
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="h-14 w-14 rounded-2xl object-cover"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-blue-600 dark:text-blue-300">{testimonial.subject}</p>
                </div>
              </div>
              <p className="mt-4 text-gray-600 dark:text-gray-300">“{testimonial.feedback}”</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;