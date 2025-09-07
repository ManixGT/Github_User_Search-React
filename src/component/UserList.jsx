import { memo } from "react";
import { Users, LoaderIcon, AlertCircle } from "lucide-react";
import UserCard from "./UserCard";

const UserList = memo(({ users, onUserClick, isLoading, error }) => {
  if (error) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Error occurred</h3>
        <p className="text-gray-600">{error}</p>
      </div>
    );
  }

  if (!isLoading && users.length === 0) {
    return (
      <div className="text-center py-12">
        <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">No users found</h3>
        <p className="text-gray-600">Try searching for a different username</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {users.map((user) => (
        <UserCard key={user.id} user={user} onClick={onUserClick} />
      ))}
      {isLoading && (
        <div className="flex justify-center py-8">
          <LoaderIcon className="w-8 h-8 animate-spin text-blue-500" />
        </div>
      )}
    </div>
  );
});

export default UserList;