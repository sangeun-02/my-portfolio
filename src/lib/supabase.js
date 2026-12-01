import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/** 환경변수가 없어도 사이트 전체가 멈추지 않도록, 설정이 없으면 null 을 내보냅니다. */
export const supabase = url && anonKey ? createClient(url, anonKey) : null;
