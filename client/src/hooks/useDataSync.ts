import { useEffect } from 'react';
import { io, Socket } from 'socket.io-client';

const SOCKET_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:5001';

let socket: Socket | null = null;

export const useDataSync = (eventName: string, callback: (data?: any) => void) => {
  useEffect(() => {
    if (!socket) {
      socket = io(SOCKET_URL);
    }

    const handleEvent = (data: any) => {
      // Execute the provided callback to refresh data
      callback(data);
    };

    socket.on(eventName, handleEvent);

    return () => {
      if (socket) {
        socket.off(eventName, handleEvent);
      }
    };
  }, [eventName, callback]);
};
