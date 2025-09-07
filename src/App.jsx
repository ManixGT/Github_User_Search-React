import useLocalStorage from "./hooks/useLocalStorage";
import useDebounce from "./hooks/useDebounce";
import { useCallback } from "react";
import { useState, useEffect, useMemo } from "react";
import useInfiniteScroll from "./hooks/useInfiniteScroller";
import UserList from "./component/UserList";
import SearchInput from "./component/SearchInput";
import UserModal from "./component/UserModal";

const App = () => {
  const [searchQuery, setSearchQuery] = useLocalStorage('github-search-query', '');
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const searchUsers = useCallback(async (query, pageNum = 1, append = false) => {
    if (!query.trim()) {
      setUsers([]);
      setHasMore(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.github.com/search/users?q=${encodeURIComponent(query)}&page=${pageNum}&per_page=30`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      setUsers(prev => append ? [...prev, ...data.items] : data.items);
      setHasMore(data.items.length === 30);
      setPage(pageNum);
    } catch (err) {
      setError(err.message);
      if (!append) setUsers([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadMore = useCallback(() => {
    if (hasMore && !isLoading && debouncedSearchQuery.trim()) {
      searchUsers(debouncedSearchQuery, page + 1, true);
    }
  }, [hasMore, isLoading, debouncedSearchQuery, page, searchUsers]);

  useInfiniteScroll(loadMore, hasMore, isLoading);

  useEffect(() => {
    setPage(1);
    searchUsers(debouncedSearchQuery, 1, false);
  }, [debouncedSearchQuery, searchUsers]);

  const handleUserClick = useCallback((user) => {
    setSelectedUser(user);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedUser(null);
  }, []);

  const memoizedUserList = useMemo(
    () => (
      <UserList
        users={users}
        onUserClick={handleUserClick}
        isLoading={isLoading}
        error={error}
      />
    ),
    [users, handleUserClick, isLoading, error]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            GitHub User Search
          </h1>
          <p className="text-gray-600 text-lg">
            Search and discover GitHub users with real-time results
          </p>
        </header>

        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          isLoading={isLoading}
        />

        {searchQuery.trim() && (
          <div className="mb-4 text-center">
            <p className="text-gray-600">
              {users.length > 0 && `Found ${users.length} users for "${searchQuery}"`}
            </p>
          </div>
        )}

        {memoizedUserList}

        {selectedUser && (
          <UserModal user={selectedUser} onClose={handleCloseModal} />
        )}
      </div>
    </div>
  );
};

export default App;