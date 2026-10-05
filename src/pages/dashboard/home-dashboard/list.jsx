import { Helmet } from 'react-helmet-async';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';

import EmptyContent from 'src/components/empty-content';
import { useSettingsContext } from 'src/components/settings';

// ----------------------------------------------------------------------

export default function HomeDashboardPage() {
  const settings = useSettingsContext();

  return (
    <>
      <Helmet>
        <title> Dashboard | Overview </title>
      </Helmet>

      <Container maxWidth={settings.themeStretch ? false : 'xl'}>
        <Box
          sx={{
            py: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '60vh',
          }}
        >
          <EmptyContent
            filled
            title="No Content Yet"
            description="Dashboard overview is currently empty."
            sx={{ py: 10, width: '100%', maxWidth: 600 }}
          />
        </Box>
      </Container>
    </>
  );
}
