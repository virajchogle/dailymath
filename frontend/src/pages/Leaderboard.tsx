import { useState, useEffect } from 'react';
import { Trophy, Medal, Award, Flame } from 'lucide-react';
import axios from 'axios';

interface LeaderboardEntry {
  rank: number;
  username: string;
  totalPoints: number;
  currentStreak: number;
  longestStreak: number;
  isCurrentUser: boolean;
}

interface LeaderboardData {
  leaderboard: LeaderboardEntry[];
  currentUserRank: number;
}

export default function Leaderboard() {
  const [data, setData] = useState<LeaderboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get('/leaderboard?limit=100');
      setData(response.data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="text-yellow-500" size={24} />;
    if (rank === 2) return <Medal className="text-gray-400" size={24} />;
    if (rank === 3) return <Medal className="text-orange-400" size={24} />;
    return <Award className="text-gray-300" size={20} />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Leaderboard</h1>
        <p className="text-gray-600">See how you rank against other mathematicians</p>
      </div>

      {data && data.currentUserRank > 3 && (
        <div className="card mb-6 bg-primary-50 border-2 border-primary-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-bold text-primary-600">#{data.currentUserRank}</div>
              <div className="text-gray-700 font-semibold">Your Rank</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Keep climbing!</div>
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <div className="space-y-2">
          {data?.leaderboard.map((entry) => (
            <div
              key={entry.rank}
              className={`flex items-center space-x-4 p-4 rounded-lg transition-colors ${
                entry.isCurrentUser
                  ? 'bg-primary-50 border-2 border-primary-300'
                  : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-center w-12">
                {getRankIcon(entry.rank)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <p className="font-semibold text-gray-900 truncate">
                    {entry.username}
                  </p>
                  {entry.isCurrentUser && (
                    <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                      You
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-sm text-gray-600">
                    <Trophy size={14} className="inline mr-1" />
                    {entry.totalPoints} pts
                  </span>
                  <span className="text-sm text-gray-600">
                    <Flame size={14} className="inline mr-1 text-orange-500" />
                    {entry.currentStreak} day{entry.currentStreak !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>

              <div className="text-right">
                <div className="text-2xl font-bold text-gray-700">#{entry.rank}</div>
              </div>
            </div>
          ))}
        </div>

        {data?.leaderboard.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <Trophy size={48} className="mx-auto mb-4 text-gray-300" />
            <p>No users on the leaderboard yet. Be the first!</p>
          </div>
        )}
      </div>
    </div>
  );
}

