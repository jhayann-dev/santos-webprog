import * as React from 'react';
import { Typography, Box } from '@mui/material';
import { BarChart } from '@mui/x-charts/BarChart';

export default function ReportsPage() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>Reports</Typography>
      <BarChart
        series={[
          { data: [10, 45, 30, 80], label: '2023' },
          { data: [20, 35, 40, 90], label: '2024' },
        ]}
        height={300}
        xAxis={[{ data: ['Q1', 'Q2', 'Q3', 'Q4'], scaleType: 'band' }]}
      />
    </Box>
  );
}