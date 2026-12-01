/** 필요한 아이콘만 가져와야 번들에서 나머지가 제거됩니다. */
import { siCss, siMui, siPostgresql, siReact, siSupabase, siUnsplash } from 'simple-icons';

/** 기술 이름(DB 의 tech_stack 값) → 브랜드 아이콘 */
export const TECH_ICONS = {
  React: siReact,
  Supabase: siSupabase,
  PostgreSQL: siPostgresql,
  CSS3: siCss,
  MUI: siMui,
  'Unsplash API': siUnsplash,
};
