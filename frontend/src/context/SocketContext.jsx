import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [liveEvent, setLiveEvent] = useState(null);

  useEffect(() => {
    const newSocket = io(window.location.origin, {
      transports: ['websocket', 'polling']
    });

    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('⚡ Connected to platform real-time stream:', newSocket.id);
    });

    newSocket.on('new_donation', (donation) => {
      const alert = {
        id: Date.now(),
        type: 'new_donation',
        title: 'New Surplus Food Available!',
        message: `${donation.donor?.organizationName || 'A Donor'} posted ${donation.quantity.amount} ${donation.quantity.unit} of "${donation.title}".`,
        timestamp: new Date(),
        data: donation
      };
      setNotifications((prev) => [alert, ...prev.slice(0, 9)]);
      setLiveEvent(alert);
      setTimeout(() => setLiveEvent(null), 6000);
    });

    newSocket.on('donation_claimed', (donation) => {
      const alert = {
        id: Date.now(),
        type: 'claimed',
        title: 'Donation Claimed!',
        message: `${donation.claimedBy?.organizationName || 'An NGO'} has claimed "${donation.title}" for pickup.`,
        timestamp: new Date(),
        data: donation
      };
      setNotifications((prev) => [alert, ...prev.slice(0, 9)]);
      setLiveEvent(alert);
      setTimeout(() => setLiveEvent(null), 6000);
    });

    newSocket.on('donation_updated', (donation) => {
      const alert = {
        id: Date.now(),
        type: 'updated',
        title: `Donation Status: ${donation.status}`,
        message: `"${donation.title}" is now marked as ${donation.status}.`,
        timestamp: new Date(),
        data: donation
      };
      setNotifications((prev) => [alert, ...prev.slice(0, 9)]);
      setLiveEvent(alert);
      setTimeout(() => setLiveEvent(null), 6000);
    });

    return () => newSocket.close();
  }, []);

  const clearNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        notifications,
        liveEvent,
        dismissLiveEvent: () => setLiveEvent(null),
        clearNotification
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);
