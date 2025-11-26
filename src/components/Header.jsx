import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { FaBars, FaSignOutAlt, FaTimes, FaUser } from 'react-icons/fa';
import { toast } from 'react-toastify';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../hooks/useAuth';

const Header = () => {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { label: 'Home', path: '/', private: false },
    { label: 'Find Partners', path: '/find-partners', private: false },
    { label: 'Create Profile', path: '/create-profile', private: true },
    { label: 'My Connections', path: '/my-connections', private: true },
  ];

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Signed out successfully');
      navigate('/');
      setDropdownOpen(false);
    } catch (error) {
      toast.error('Unable to logout right now.');
    }
  };

  const renderLinks = (isMobile = false) =>
    navItems
      .filter((item) => !item.private || user)
      .map((item) => (
        <Link
          key={item.path}
          to={item.path}
          onClick={() => {
            if (isMobile) setMobileMenuOpen(false);
            setDropdownOpen(false);
          }}
          className="text-gray-700 transition hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400"
        >
          {item.label}
        </Link>
      ));

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur dark:border-gray-800 dark:bg-gray-900/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-lg font-bold text-white">
            SM
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-900 dark:text-white">StudyMate</p>
            <p className="text-xs uppercase tracking-wide text-blue-600 dark:text-blue-300">
              Find Your Perfect Study Partner
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">{renderLinks()}</nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-2 py-1 text-left shadow-sm dark:border-gray-700 dark:bg-gray-800"
              >
                <img
                  src={user.photoURL || 'https://i.ibb.co/JpB7F5g/avatar-placeholder.png'}
                  alt={user.displayName || 'Profile avatar'}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="hidden text-left lg:block">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {user.displayName || 'StudyMate User'}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Account</p>
                </div>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-60 rounded-2xl border border-gray-100 bg-white p-3 shadow-2xl dark:border-gray-700 dark:bg-gray-900">
                  <Link
                    to="/profile"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800"
                  >
                    <FaUser /> Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-2 text-left text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-3 md:flex">
              <Link
                to="/login"
                className="rounded-xl border border-gray-200 px-4 py-2 font-medium text-gray-700 transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-200"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 font-semibold text-white shadow hover:shadow-lg"
              >
                Register
              </Link>
            </div>
          )}

          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-xl border border-gray-200 p-2 text-gray-700 md:hidden dark:border-gray-700 dark:text-gray-200"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-6 shadow-lg dark:border-gray-800 dark:bg-gray-900 md:hidden">
          <div className="flex flex-col gap-4">{renderLinks(true)}</div>
          <div className="mt-6 flex flex-col gap-3">
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700 dark:border-gray-700 dark:text-gray-200"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-xl bg-red-500 px-4 py-3 font-semibold text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-gray-200 px-4 py-3 text-center font-semibold text-gray-700 dark:border-gray-700 dark:text-gray-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-3 text-center font-semibold text-white"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;