import {render, screen} from '@testing-library/react';
import {NextIntlClientProvider} from 'next-intl';

import DashboardPage from '@/components/pages/DashboardPage';

const messages = {
  Dashboard: {
    title: 'Dashboard',
    kpiPatients: 'Active patients',
    kpiAppointments: "Today's appointments",
    kpiRevenue: 'Revenue (MTD)',
    chartTitle: 'Trends (placeholder)',
    demoCounter: 'Persistent demo counter',
    increment: 'Increment',
  },
};

describe('DashboardPage', () => {
  it('renders the dashboard title', () => {
    render(
      <NextIntlClientProvider locale="en" messages={messages}>
        <DashboardPage />
      </NextIntlClientProvider>,
    );

    expect(screen.getByRole('heading', {name: 'Dashboard'})).toBeInTheDocument();
  });
});
