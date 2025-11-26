import { useEffect, useState } from 'react';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import api from '../services/api';
import Loader from '../components/Loader';
import { useAuth } from '../hooks/useAuth';

const MyConnections = () => {
  const { user } = useAuth();
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fetchConnections = async () => {
    if (!user?.email) return;
    try {
      setLoading(true);
      const { data } = await api.get('/requests', { params: { email: user.email } });
      setConnections(data);
    } catch (error) {
      toast.error('Unable to load your connections.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchConnections();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email]);

  const handleDelete = async (id) => {
    const shouldDelete = window.confirm('Remove this connection request?');
    if (!shouldDelete) return;
    try {
      await api.delete(`/requests/${id}`);
      toast.success('Request removed.');
      fetchConnections();
    } catch (error) {
      toast.error('Unable to delete the request.');
    }
  };

  const startEditing = (connection) => {
    setEditing(connection);
    setMessage(connection.message || '');
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    if (!editing) return;
    try {
      setSubmitting(true);
      await api.patch(`/requests/${editing._id}`, { message });
      toast.success('Request updated.');
      setEditing(null);
      setMessage('');
      fetchConnections();
    } catch (error) {
      toast.error('Unable to update the request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-gray-50 px-4 py-16 dark:bg-gray-950">
      <div className="mx-auto max-w-6xl rounded-3xl bg-white p-8 shadow-2xl dark:bg-gray-900">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600 dark:text-blue-300">
            My Connections
          </p>
          <h1 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
            Requests you have sent
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Stay organized with every partner request. Update your message or delete a request any
            time.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-gray-100 dark:border-gray-800">
          {loading ? (
            <Loader />
          ) : connections.length === 0 ? (
            <p className="p-10 text-center text-gray-600 dark:text-gray-300">
              No partner requests yet. Visit the Find Partners page to get started.
            </p>
          ) : (
            <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-800">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide text-gray-500">
                    Partner
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide text-gray-500">
                    Subject
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide text-gray-500">
                    Study Mode
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide text-gray-500">
                    Message
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wide text-gray-500">
                    Status
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold uppercase tracking-wide text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {connections.map((connection) => (
                  <tr key={connection._id} className="bg-white dark:bg-gray-900">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={connection.partnerImage}
                          alt={connection.partnerName}
                          className="h-12 w-12 rounded-2xl object-cover"
                        />
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {connection.partnerName}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {connection.experienceLevel}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-200">{connection.subject}</td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-200">
                      {connection.studyMode}
                    </td>
                    <td className="px-6 py-4 text-gray-700 dark:text-gray-200">
                      {connection.message || '—'}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-amber-600 dark:text-amber-400">
                      {connection.status || 'Pending'}
                    </td>
                    <td className="px-6 py-4 text-right text-gray-600 dark:text-gray-300">
                      <button
                        type="button"
                        onClick={() => startEditing(connection)}
                        className="rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold transition hover:border-blue-500 hover:text-blue-600 dark:border-gray-700 dark:text-gray-200"
                      >
                        <FaEdit />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(connection._id)}
                        className="ml-3 rounded-xl border border-gray-200 px-3 py-2 text-sm font-semibold text-red-500 transition hover:border-red-500 dark:border-gray-700"
                      >
                        <FaTrashAlt />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl dark:bg-gray-900">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Update Request Message
            </h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              Update your message for {editing.partnerName}
            </p>
            <form onSubmit={handleUpdate} className="mt-6 space-y-4">
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows="5"
                className="w-full rounded-2xl border border-gray-200 bg-transparent px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
              ></textarea>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(null);
                    setMessage('');
                  }}
                  className="rounded-2xl border border-gray-200 px-4 py-2 font-semibold text-gray-700 transition hover:border-gray-400 dark:border-gray-700 dark:text-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-2xl bg-blue-600 px-6 py-2 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default MyConnections;
