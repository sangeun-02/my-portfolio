import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Pagination from '@mui/material/Pagination';
import GuestbookItem from './guestbook-item.jsx';

const PAGE_SIZE = 5;

/**
 * 페이지네이션이 적용된 방명록 목록
 *
 * Props:
 * @param {array} entries - 최신순으로 정렬된 방명록 목록 [Required]
 * @param {boolean} isLoading - 불러오는 중 여부 [Required]
 * @param {string} errorMessage - 조회 실패 안내 문구 [Optional, 기본값: '']
 *
 * Example usage:
 * <GuestbookList entries={ entries } isLoading={ isLoading } />
 */
function GuestbookList({ entries, isLoading, errorMessage = '' }) {
  const [page, setPage] = useState(1);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
        <CircularProgress aria-label="방명록 불러오는 중" />
      </Box>
    );
  }

  const pageCount = Math.ceil(entries.length / PAGE_SIZE);
  const visibleEntries = entries.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <Box className="guestbook-list">
      {errorMessage && <Alert severity="warning">{errorMessage}</Alert>}
      {!errorMessage && entries.length === 0 && (
        <Box sx={{ py: 4, textAlign: 'center', color: 'text.secondary' }}>
          아직 방명록이 없어요. 첫 번째 글을 남겨주세요!
        </Box>
      )}
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
        {visibleEntries.map(({ id, name, message, created_at: createdAt }) => (
          <GuestbookItem key={id} name={name} message={message} createdAt={createdAt} />
        ))}
      </Box>
      {pageCount > 1 && (
        <Pagination
          count={pageCount}
          page={page}
          onChange={(_, nextPage) => setPage(nextPage)}
          color="primary"
          sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}
        />
      )}
    </Box>
  );
}

export default GuestbookList;
