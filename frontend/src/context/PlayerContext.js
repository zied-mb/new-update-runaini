import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const PlayerContext = createContext();
const API_URL = 'http://localhost:8000/api';

export const PlayerProvider = ({ children }) => {
  const [player, setPlayer] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPlayer = useCallback(async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem('token');
      const userStr = localStorage.getItem('user');

      if (!userStr || !token) {
        setIsLoading(false);
        return;
      }

      const userObj = JSON.parse(userStr);
      
      if (userObj.role !== 'player') {
        setIsLoading(false);
        return;
      }

      const playerId = userObj.player_id || userObj.id;

      if (!playerId) {
        setIsLoading(false);
        return;
      }

      const response = await axios.get(`${API_URL}/players/${playerId}/`, {
        headers: { Authorization: `Token ${token}` }
      });

      setPlayer(response.data);
    } catch (error) {
      console.error('Error fetching player in context:', error);
      toast.error('Failed to load your profile data.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPlayer();
  }, [fetchPlayer]);

  const updatePlayer = (updated) => {
    setPlayer(updated);
  };

  const refreshPlayer = async () => {
    await fetchPlayer();
  };

  return (
    <PlayerContext.Provider value={{ player, isLoading, updatePlayer, refreshPlayer }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => useContext(PlayerContext); 