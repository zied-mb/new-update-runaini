import React from 'react';
import toast, { Toaster } from 'react-hot-toast';
import PlayerProfileView from '../administration/playermanagement/shared/PlayerProfileView';
import { usePlayer } from '../../context/PlayerContext';

const PlayerProfile = () => {
  const { player, isLoading } = usePlayer();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#00d0cb]"></div>
      </div>
    );
  }

  if (!player) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center p-4">
        <h2 className="text-xl text-gray-400 mb-4">No profile data available</h2>
        <p className="text-gray-500 mb-6">Please ensure your account is properly linked to a player profile.</p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 rounded-xl text-white font-medium bg-gradient-to-r from-[#902bd1] to-[#4fb0ff]"
        >
          Refresh
        </button>
      </div>
    );
  }

  const stats = {
    matches: player.matches_played || '-',
    goals: player.goals_scored || '-',
    attendance: player.attendance_percentage || '-',
    health: player.health_status || 'Optimal'
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-4 md:p-8">
      <Toaster position="top-right" />
      <PlayerProfileView
        player={player}
        stats={stats}
      />
    </div>
  );
};

export default PlayerProfile;