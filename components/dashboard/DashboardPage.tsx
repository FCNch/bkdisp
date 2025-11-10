
import React, { useEffect, useState } from 'react';
import StatCard from './StatCard';
import TrafficChart from './TrafficChart';
import PlanDistributionChart from './PlanDistributionChart';
import { getDashboardStats, getTrafficData, getPlanDistribution } from '../../services/mockApi';

interface DashboardStats {
  activeCustomers: number;
  totalRevenue: number;
  openTickets: number;
  networkUptime: number;
}

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [trafficData, setTrafficData] = useState<any[]>([]);
  const [planData, setPlanData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsRes, trafficRes, planRes] = await Promise.all([
          getDashboardStats(),
          getTrafficData(),
          getPlanDistribution(),
        ]);
        setStats(statsRes);
        setTrafficData(trafficRes);
        setPlanData(planRes);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-full"><p className="text-text-secondary">Loading dashboard...</p></div>;
  }
  
  if (!stats) {
    return <div className="flex justify-center items-center h-full"><p className="text-red-400">Failed to load dashboard data.</p></div>;
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Active Customers" value={stats.activeCustomers.toLocaleString()} />
        <StatCard title="Monthly Revenue" value={`$${(stats.totalRevenue / 12).toLocaleString('en-US', {maximumFractionDigits: 0})}`} />
        <StatCard title="Open Tickets" value={stats.openTickets.toString()} />
        <StatCard title="Network Uptime" value={`${stats.networkUptime}%`} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TrafficChart data={trafficData} />
        </div>
        <div>
          <PlanDistributionChart data={planData} />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
