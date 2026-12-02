import { createContext, useContext, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { allEvents, initialNotifications } from '../data/events';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [following, setFollowing] = useState([]);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [invitedFriends, setInvitedFriends] = useState([]);
  const [filters, setFilters] = useState({
    categories: [],
    date: null,
    priceMin: 0,
    priceMax: 200,
  });

  const toggleBookmark = (eventId) => {
    setBookmarks((prev) =>
      prev.includes(eventId)
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId],
    );
  };

  const buyTicket = (eventId) => {
    if (tickets.includes(eventId)) {
      Alert.alert('EventHub', 'Bạn đã mua vé sự kiện này rồi.');
      return false;
    }
    setTickets((prev) => [...prev, eventId]);
    Alert.alert('Thanh toán thành công', 'Vé của bạn đã được lưu trong Events.');
    return true;
  };

  const toggleFollow = (organizerId) => {
    setFollowing((prev) =>
      prev.includes(organizerId)
        ? prev.filter((id) => id !== organizerId)
        : [...prev, organizerId],
    );
  };

  const inviteFriend = (friendId) => {
    setInvitedFriends((prev) =>
      prev.includes(friendId) ? prev : [...prev, friendId],
    );
  };

  const respondFriendRequest = (id, accept) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              type: 'info',
              message: accept ? 'You are now friends' : 'Request declined',
              unread: false,
            }
          : n,
      ),
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const signIn = ({ email, password, fullName }) => {
    setUser({
      id: 'u1',
      fullName: fullName || 'Ashfak Sayem',
      email: email || 'abc@email.com',
      password: password || '',
      avatar: 'https://i.pravatar.cc/150?img=12',
      about: 'Enjoy your favorite dish and a lovely your friends and family and have a great time.',
      interests: ['Games Online', 'Concert', 'Music', 'Art', 'Movie', 'Travel'],
      followingCount: 350,
      followersCount: 346,
    });
  };

  const signOut = () => {
    setUser(null);
  };

  const updateProfile = (patch) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const getEventById = (id) => allEvents.find((e) => e.id === id);

  const value = useMemo(
    () => ({
      user,
      hasOnboarded,
      setHasOnboarded,
      bookmarks,
      tickets,
      following,
      notifications,
      invitedFriends,
      filters,
      setFilters,
      toggleBookmark,
      buyTicket,
      toggleFollow,
      inviteFriend,
      respondFriendRequest,
      markAllNotificationsRead,
      signIn,
      signOut,
      updateProfile,
      getEventById,
      allEvents,
      unreadCount: notifications.filter((n) => n.unread).length,
    }),
    [
      user,
      hasOnboarded,
      bookmarks,
      tickets,
      following,
      notifications,
      invitedFriends,
      filters,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
