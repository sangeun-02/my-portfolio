import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

/** 최신 글만 이 개수까지 가져옵니다. */
const MAX_ENTRIES = 20;
const NOT_CONFIGURED_MESSAGE = '방명록 설정이 아직 완료되지 않았습니다.';
const LOAD_ERROR_MESSAGE = '방명록을 불러오지 못했습니다. 잠시 후 다시 시도해주세요.';

/** 방명록 목록 조회와 작성을 담당하는 훅 */
export function useGuestbook() {
  const [entries, setEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(Boolean(supabase));
  const [loadError, setLoadError] = useState(supabase ? '' : NOT_CONFIGURED_MESSAGE);

  const fetchEntries = useCallback(async () => {
    if (!supabase) return;

    /** email 은 조회 권한이 없으므로 컬럼을 반드시 명시합니다. */
    const { data, error } = await supabase
      .from('guestbook')
      .select('id, name, message, created_at')
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .limit(MAX_ENTRIES);

    if (error) {
      setLoadError(LOAD_ERROR_MESSAGE);
    } else {
      setEntries(data);
      setLoadError('');
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const addEntry = useCallback(
    async ({ name, message, email }) => {
      if (!supabase) return false;

      const { error } = await supabase.from('guestbook').insert({
        name: name.trim(),
        message: message.trim(),
        email: email.trim() || null,
      });

      if (error) return false;

      await fetchEntries();
      return true;
    },
    [fetchEntries],
  );

  return { entries, isLoading, loadError, addEntry };
}
