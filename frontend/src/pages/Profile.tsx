import { useState, useEffect } from 'react';
import { User as UserIcon, Trophy, Flame, Calendar, Target, LogOut } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

interface ProfileData {
  user: {
    id: string;
    username: string;
    email: string;
    totalPoints: number;
    currentStreak: number;
    longestStreak: number;
    lastActiveDate: string;
    createdAt: string;
  };
  stats: {
    totalAnswered: number;
    weeklyAnswered: number;
    rank: number;
  };
}

export default function Profile() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await axios.get('/user/profile');
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-600">Failed to load profile</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile</h1>
        <p className="text-gray-600">Your math journey at a glance</p>
      </div>

      {/* Profile Header */}
      <div className="card mb-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
              <UserIcon className="text-primary-600" size={40} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{profile.user.username}</h2>
              <p className="text-gray-600">{profile.user.email}</p>
              <p className="text-sm text-gray-500 mt-1">
                Member since {formatDate(profile.user.createdAt)}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            className="btn-secondary flex items-center space-x-2"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="card text-center">
          <Trophy className="text-yellow-500 mx-auto mb-2" size={32} />
          <div className="text-3xl font-bold text-gray-900">{profile.user.totalPoints}</div>
          <div className="text-sm text-gray-600">Total Points</div>
        </div>

        <div className="card text-center">
          <Flame className="text-orange-500 mx-auto mb-2" size={32} />
          <div className="text-3xl font-bold text-gray-900">{profile.user.currentStreak}</div>
          <div className="text-sm text-gray-600">Current Streak</div>
        </div>

        <div className="card text-center">
          <Calendar className="text-blue-500 mx-auto mb-2" size={32} />
          <div className="text-3xl font-bold text-gray-900">{profile.user.longestStreak}</div>
          <div className="text-sm text-gray-600">Longest Streak</div>
        </div>

        <div className="card text-center">
          <Target className="text-green-500 mx-auto mb-2" size={32} />
          <div className="text-3xl font-bold text-gray-900">#{profile.stats.rank}</div>
          <div className="text-sm text-gray-600">Global Rank</div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="card">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Statistics</h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-gray-200">
            <span className="text-gray-700">Total Questions Answered</span>
            <span className="text-xl font-bold text-primary-600">{profile.stats.totalAnswered}</span>
          </div>

          <div className="flex justify-between items-center pb-4 border-b border-gray-200">
            <span className="text-gray-700">This Week's Progress</span>
            <span className="text-xl font-bold text-primary-600">{profile.stats.weeklyAnswered}</span>
          </div>

          <div className="flex justify-between items-center pb-4 border-b border-gray-200">
            <span className="text-gray-700">Average Points per Question</span>
            <span className="text-xl font-bold text-primary-600">
              {profile.stats.totalAnswered > 0
                ? Math.round(profile.user.totalPoints / profile.stats.totalAnswered)
                : 0}
            </span>
          </div>

          {profile.user.lastActiveDate && (
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Last Active</span>
              <span className="text-lg font-semibold text-gray-600">
                {formatDate(profile.user.lastActiveDate)}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Achievements Section */}
      <div className="card mt-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Achievements</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {profile.user.currentStreak >= 7 && (
            <div className="text-center p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
              <Flame className="text-orange-500 mx-auto mb-2" size={32} />
              <div className="font-semibold text-gray-900">Week Warrior</div>
              <div className="text-xs text-gray-600">7+ day streak</div>
            </div>
          )}

          {profile.stats.totalAnswered >= 10 && (
            <div className="text-center p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
              <Target className="text-blue-500 mx-auto mb-2" size={32} />
              <div className="font-semibold text-gray-900">Dedicated</div>
              <div className="text-xs text-gray-600">10+ questions solved</div>
            </div>
          )}

          {profile.user.totalPoints >= 500 && (
            <div className="text-center p-4 bg-yellow-50 rounded-lg border-2 border-yellow-200">
              <Trophy className="text-yellow-500 mx-auto mb-2" size={32} />
              <div className="font-semibold text-gray-900">Point Master</div>
              <div className="text-xs text-gray-600">500+ points earned</div>
            </div>
          )}

          {profile.stats.rank <= 10 && (
            <div className="text-center p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
              <Trophy className="text-purple-500 mx-auto mb-2" size={32} />
              <div className="font-semibold text-gray-900">Top 10</div>
              <div className="text-xs text-gray-600">Elite mathematician</div>
            </div>
          )}
        </div>

        {profile.stats.totalAnswered === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Trophy size={48} className="mx-auto mb-4 text-gray-300" />
            <p>Complete challenges to unlock achievements!</p>
          </div>
        )}
      </div>
    </div>
  );
}

