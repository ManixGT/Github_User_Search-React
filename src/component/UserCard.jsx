import { memo } from "react";
import { Github, ExternalLink } from "lucide-react";

const UserCard = memo(({ user, onClick }) => {
  return (
    <div
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-6 cursor-pointer border border-gray-200 hover:border-blue-300"
      onClick={() => onClick(user)}
    >
      <div className="flex items-center space-x-4">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {user.login}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Score: {user.score.toFixed(1)}
          </p>
          <div className="flex items-center mt-2 text-sm text-gray-600">
            <Github className="w-4 h-4 mr-1" />
            <span>GitHub Profile</span>
          </div>
        </div>
        <ExternalLink className="w-5 h-5 text-gray-400" />
      </div>
    </div>
  );
});

export default UserCard;