import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase.js';

/** 목록 ↔ 상세를 오갈 때 다시 요청하지 않도록 결과를 보관합니다. */
let cachedProjects = null;

async function requestProjects() {
  if (!supabase) throw new Error('Supabase 설정이 없습니다.');

  const { data, error } = await supabase
    .from('projects')
    .select('id, title, description, tech_stack, detail_url, thumbnail_url, github_url, contribution, highlights')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true });

  if (error) throw error;
  return data;
}

/** 게시된 프로젝트 목록을 표시 순서대로 가져오는 훅 */
export function useProjects() {
  const [projects, setProjects] = useState(cachedProjects ?? []);
  const [isLoading, setIsLoading] = useState(!cachedProjects);
  const [hasError, setHasError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cachedProjects) return undefined;

    let isActive = true;
    requestProjects()
      .then((data) => {
        cachedProjects = data;
        if (isActive) setProjects(data);
      })
      .catch(() => {
        if (isActive) setHasError(true);
      })
      .finally(() => {
        if (isActive) setIsLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setHasError(false);
    setIsLoading(true);
    setAttempt((prev) => prev + 1);
  }, []);

  return { projects, isLoading, hasError, retry };
}
