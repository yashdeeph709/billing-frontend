import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Box, Tabs, Tab } from '@mui/material';

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  // Map current path to tab value
  const currentTab = location.pathname.startsWith('/doctors')
    ? '/doctors'
    : location.pathname.startsWith('/appointments')
    ? '/appointments'
    : '/patients';

  return (
    <Box>
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={currentTab} onChange={(_, newValue) => navigate(newValue)}>
          <Tab label="Patients" value="/patients" />
          <Tab label="Doctors" value="/doctors" />
          <Tab label="Appointments" value="/appointments" />
        </Tabs>
      </Box>
      <Outlet />
    </Box>
  );
}
