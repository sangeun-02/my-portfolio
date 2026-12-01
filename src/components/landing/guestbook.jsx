import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { useGuestbook } from '../../hooks/use-guestbook.js';
import GuestbookForm from './guestbook-form.jsx';
import GuestbookList from './guestbook-list.jsx';

/**
 * 방명록 (작성 폼 + 목록)
 *
 * Example usage:
 * <Guestbook />
 */
function Guestbook() {
  const { entries, isLoading, loadError, addEntry } = useGuestbook();

  return (
    <Box className="guestbook">
      <Typography component="h3" variant="h6" sx={{ fontWeight: 700, mb: 2, textAlign: 'center' }}>
        방명록
      </Typography>
      <GuestbookForm onSubmit={addEntry} />
      <Divider sx={{ mt: 3, mb: 1 }} />
      <GuestbookList entries={entries} isLoading={isLoading} errorMessage={loadError} />
    </Box>
  );
}

export default Guestbook;
