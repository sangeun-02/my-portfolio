import Box from '@mui/material/Box';
import { formatDate } from '../../utils/format-date.js';

/**
 * 방명록 글 한 건
 *
 * Props:
 * @param {string} name - 작성자 이름 [Required]
 * @param {string} message - 방명록 내용 [Required]
 * @param {string} createdAt - 작성 일시 (ISO 문자열) [Required]
 *
 * Example usage:
 * <GuestbookItem name="방문자" message="잘 봤어요" createdAt="2026-12-01T09:00:00Z" />
 */
function GuestbookItem({ name, message, createdAt }) {
  return (
    <Box
      component="li"
      className="guestbook-item"
      sx={{ py: 2, borderBottom: '1px solid', borderColor: 'divider', overflowWrap: 'anywhere' }}
    >
      <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1 }}>
        <Box className="guestbook-item__name" sx={{ fontWeight: 700 }}>
          {name}
        </Box>
        <Box
          component="time"
          dateTime={createdAt}
          className="guestbook-item__date"
          sx={{ fontSize: '0.8rem', color: 'text.secondary' }}
        >
          {formatDate(createdAt)}
        </Box>
      </Box>
      <Box className="guestbook-item__message" sx={{ mt: 0.5, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
        {message}
      </Box>
    </Box>
  );
}

export default GuestbookItem;
