import { useState, useEffect } from 'react';
import { adminApiService, type Experience } from '../services/api';

const Experiences = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const experiencesData = await adminApiService.getExperiences();
      setExperiences(experiencesData);
    } catch (err) {
      setError('Failed to load experiences');
      console.error('Error fetching experiences:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (experienceId: number, newStatus: string) => {
    try {
      await adminApiService.updateExperienceStatus(experienceId, newStatus);
      fetchExperiences();
    } catch (err) {
      setError('Failed to update experience status');
      console.error('Error updating experience status:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Experiences Management</h1>
        <p className="text-gray-400">Manage spa treatments, dining experiences, and activities</p>
      </div>

      {error && (
        <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="card">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400">Experience ID</th>
                <th className="text-left py-3 px-4 text-gray-400">Guest</th>
                <th className="text-left py-3 px-4 text-gray-400">Type</th>
                <th className="text-left py-3 px-4 text-gray-400">Experience</th>
                <th className="text-left py-3 px-4 text-gray-400">Date</th>
                <th className="text-left py-3 px-4 text-gray-400">Time</th>
                <th className="text-left py-3 px-4 text-gray-400">Guests</th>
                <th className="text-left py-3 px-4 text-gray-400">Status</th>
                <th className="text-left py-3 px-4 text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody>
              {experiences.map((experience) => (
                <tr key={experience.id} className="border-b border-gray-700">
                  <td className="py-3 px-4 text-white">#{experience.id}</td>
                  <td className="py-3 px-4">
                    <div>
                      <p className="text-white font-medium">{experience.user?.full_name}</p>
                      <p className="text-sm text-gray-400">{experience.user?.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-white capitalize">{experience.experience_type}</td>
                  <td className="py-3 px-4 text-white">{experience.experience_name}</td>
                  <td className="py-3 px-4 text-gray-300">
                    {new Date(experience.date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-gray-300">{experience.time || 'N/A'}</td>
                  <td className="py-3 px-4 text-gray-300">{experience.guests}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      experience.status === 'completed' 
                        ? 'bg-green-900/50 text-green-300'
                        : experience.status === 'cancelled'
                        ? 'bg-red-900/50 text-red-300'
                        : 'bg-yellow-900/50 text-yellow-300'
                    }`}>
                      {experience.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={experience.status}
                      onChange={(e) => handleStatusUpdate(experience.id, e.target.value)}
                      className="bg-gray-700 border border-gray-600 rounded px-2 py-1 text-sm"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Experiences;
