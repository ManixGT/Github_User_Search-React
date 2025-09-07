import { useState, memo, useEffect } from "react";
import { Loader } from "lucide-react";

const UserModal = memo(({ user, onClose }) => {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://api.github.com/users/${user.login}`);
        if (!response.ok) throw new Error('Failed to fetch user details');
        const data = await response.json();
        setUserDetails(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [user.login]);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <div className="flex items-center justify-center">
            <Loader className="w-8 h-8 animate-spin text-blue-500" />
            <span className="ml-2 text-gray-600">Loading user details...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <div className="flex items-center text-red-600 mb-4">
            <AlertCircle className="w-6 h-6 mr-2" />
            <span>Error loading user details</span>
          </div>
          <button
            onClick={onClose}
            className="w-full bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-lg w-full mx-4 max-h-96 overflow-y-auto">
        <div className="flex items-center space-x-4 mb-6">
          <img
            src={userDetails.avatar_url}
            alt={userDetails.login}
            className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{userDetails.name || userDetails.login}</h2>
            <p className="text-gray-600">@{userDetails.login}</p>
          </div>
        </div>

        {userDetails.bio && (
          <p className="text-gray-700 mb-4">{userDetails.bio}</p>
        )}

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{userDetails.public_repos}</div>
            <div className="text-sm text-gray-500">Repositories</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{userDetails.followers}</div>
            <div className="text-sm text-gray-500">Followers</div>
          </div>
        </div>

        {userDetails.location && (
          <p className="text-gray-600 mb-2">📍 {userDetails.location}</p>
        )}

        {userDetails.company && (
          <p className="text-gray-600 mb-2">🏢 {userDetails.company}</p>
        )}

        <div className="flex space-x-3 mt-6">
          <a
            href={userDetails.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors text-center"
          >
            View Profile
          </a>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
});

export default UserModal