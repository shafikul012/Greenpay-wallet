
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { CategorizedTransaction } from '../types';
import { TransactionCategory } from '../types';

interface SpendingChartProps {
  data: CategorizedTransaction[];
}

const COLORS: { [key in TransactionCategory]?: string } = {
  [TransactionCategory.FOOD_AND_DRINK]: '#8884d8',
  [TransactionCategory.SHOPPING]: '#82ca9d',
  [TransactionCategory.TRANSPORT]: '#ffc658',
  [TransactionCategory.BILLS_AND_UTILITIES]: '#ff8042',
  [TransactionCategory.ENTERTAINMENT]: '#0088FE',
  [TransactionCategory.HEALTH]: '#00C49F',
  [TransactionCategory.TRAVEL]: '#FFBB28',
  [TransactionCategory.TRANSFERS]: '#A4DE6C',
  [TransactionCategory.OTHER]: '#d0ed57',
};
const DEFAULT_COLOR = '#888888';

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-700/80 backdrop-blur-sm p-3 rounded-lg border border-gray-600">
        <p className="label text-white">{`${payload[0].name} : ₹${payload[0].value.toFixed(2)}`}</p>
        <p className="intro text-gray-400">{`(${(payload[0].percent * 100).toFixed(0)}%)`}</p>
      </div>
    );
  }
  return null;
};

const SpendingChart: React.FC<SpendingChartProps> = ({ data }) => {
  const chartData = useMemo(() => {
    const spendingByCategory = data
      .filter(t => t.type === 'debit')
      .reduce((acc, transaction) => {
        const category = transaction.category || TransactionCategory.OTHER;
        acc[category] = (acc[category] || 0) + transaction.amount;
        return acc;
      }, {} as { [key in TransactionCategory]?: number });

    return Object.entries(spendingByCategory)
      .map(([name, value]) => ({ name: name as TransactionCategory, value: value ?? 0 }))
      .sort((a, b) => b.value - a.value);
  }, [data]);

  if (chartData.length === 0) {
      return (
          <div className="text-center py-10 text-gray-500">
              No spending data available to display chart.
          </div>
      )
  }

  return (
    <div style={{ width: '100%', height: 250 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[entry.name] || DEFAULT_COLOR} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SpendingChart;