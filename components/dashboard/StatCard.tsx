
import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value }) => {
  return (
    <div className="bg-secondary p-6 rounded-lg shadow-lg">
      <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
      <p className="text-3xl font-bold text-text-primary mt-2">{value}</p>
    </div>
  );
};

export default StatCard;
