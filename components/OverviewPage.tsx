import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useAuth } from '../context/AuthContext';
import { api, Stats } from '../utils/api';
import { Package, FileText, GitMerge, Users, TrendingUp } from 'lucide-react';

export function OverviewPage() {
  const { user, accessToken } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);
  const [userStats, setUserStats] = useState({ donations: 0, requests: 0, matches: 0 });

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const globalStats = await api.getStats();
      setStats(globalStats);

      if (accessToken) {
        if (user?.role === 'donor') {
          const donations = await api.getMyDonations(accessToken);
          const matches = await api.getMyMatches(accessToken);
          setUserStats({
            donations: donations.length,
            requests: 0,
            matches: matches.length,
          });
        } else if (user?.role === 'organization') {
          const requests = await api.getMyRequests(accessToken);
          const matches = await api.getMyMatches(accessToken);
          setUserStats({
            donations: 0,
            requests: requests.length,
            matches: matches.length,
          });
        }
      }
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  }

  return (
    <div className="space-y-6">
      {/* Welcome Card */}
      <Card className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <CardContent className="p-8">
          <h2 className="text-3xl mb-2">
            Welcome back, {user?.role === 'organization' ? user.organization?.org_name : user?.name}!
          </h2>
          <p className="text-xl opacity-90">
            {user?.role === 'donor'
              ? 'Thank you for making a difference by donating food.'
              : user?.role === 'organization'
              ? 'Connect with donors to help your community.'
              : 'Manage the ireNet platform and facilitate connections.'}
          </p>
        </CardContent>
      </Card>

      {/* Personal Stats */}
      {user?.role !== 'admin' && (
        <div>
          <h3 className="text-xl mb-4">Your Activity</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {user?.role === 'donor' && (
              <>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm">My Donations</CardTitle>
                    <Package className="size-5 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl">{userStats.donations}</div>
                    <p className="text-xs text-gray-500">Total donations created</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm">Matches</CardTitle>
                    <GitMerge className="size-5 text-blue-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl">{userStats.matches}</div>
                    <p className="text-xs text-gray-500">Successful matches</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm">Impact</CardTitle>
                    <TrendingUp className="size-5 text-purple-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl">{userStats.matches}</div>
                    <p className="text-xs text-gray-500">People helped</p>
                  </CardContent>
                </Card>
              </>
            )}
            {user?.role === 'organization' && (
              <>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm">My Requests</CardTitle>
                    <FileText className="size-5 text-blue-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl">{userStats.requests}</div>
                    <p className="text-xs text-gray-500">Total requests created</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm">Matches</CardTitle>
                    <GitMerge className="size-5 text-green-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl">{userStats.matches}</div>
                    <p className="text-xs text-gray-500">Requests fulfilled</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm">Impact</CardTitle>
                    <TrendingUp className="size-5 text-purple-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl">{userStats.matches}</div>
                    <p className="text-xs text-gray-500">Items received</p>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      )}

      {/* Global Stats */}
      <div>
        <h3 className="text-xl mb-4">Platform Statistics</h3>
        <div className="grid md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Total Users</CardTitle>
              <Users className="size-5 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{stats?.totalUsers || 0}</div>
              <p className="text-xs text-gray-500">Registered users</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Total Donations</CardTitle>
              <Package className="size-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{stats?.totalDonations || 0}</div>
              <p className="text-xs text-gray-500">Items donated</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Total Requests</CardTitle>
              <FileText className="size-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{stats?.totalRequests || 0}</div>
              <p className="text-xs text-gray-500">Items requested</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm">Total Matches</CardTitle>
              <GitMerge className="size-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl">{stats?.totalMatches || 0}</div>
              <p className="text-xs text-gray-500">Successful matches</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Get started with these common tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {user?.role === 'donor' && (
              <>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <Package className="size-8 text-green-600 mb-2" />
                  <h4 className="font-medium mb-1">Create a Donation</h4>
                  <p className="text-sm text-gray-600">
                    List food items you'd like to donate
                  </p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <FileText className="size-8 text-blue-600 mb-2" />
                  <h4 className="font-medium mb-1">Browse Requests</h4>
                  <p className="text-sm text-gray-600">
                    See what organizations need
                  </p>
                </div>
              </>
            )}
            {user?.role === 'organization' && (
              <>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <FileText className="size-8 text-blue-600 mb-2" />
                  <h4 className="font-medium mb-1">Create a Request</h4>
                  <p className="text-sm text-gray-600">
                    Request food items you need
                  </p>
                </div>
                <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <Package className="size-8 text-green-600 mb-2" />
                  <h4 className="font-medium mb-1">Browse Donations</h4>
                  <p className="text-sm text-gray-600">
                    See what's available from donors
                  </p>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
