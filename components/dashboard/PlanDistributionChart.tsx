
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface PlanDistributionChartProps {
  data: { name: string; value: number }[];
}

const COLORS = ['#38bdf8', '#818cf8', '#fbbf24'];

const PlanDistributionChart: React.FC<PlanDistributionChartProps> = ({ data }) => {
  return (
    <div className="bg-secondary p-6 rounded-lg shadow-lg h-96">
      <h3 className="text-lg font-semibold text-text-primary mb-4">Customer Plan Distribution</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={110}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
             contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #374151' }}
             labelStyle={{ color: '#f8fafc' }}
          />
          <Legend wrapperStyle={{ color: '#f8fafc', paddingTop: '20px' }}/>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PlanDistributionChart;
