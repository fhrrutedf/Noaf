'use client';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

type KpiCardProps = {
  label: string;
  value: string;
};

export default function KpiCard({label, value}: KpiCardProps) {
  return (
    <Card>
      <CardContent>
        <Typography variant="body2" color="text.secondary" sx={{mb: 1}}>
          {label}
        </Typography>
        <Typography variant="h5" sx={{fontWeight: 800}}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
