import { useCallback, useEffect, useMemo, useState } from 'react';
import { ABOUT_ME_DATA } from '../utils/about-me-data.js';
import { applyEdits, getHomeData } from '../utils/portfolio-logic.js';
import { PortfolioContext } from './portfolio-context.js';

/** 편집과 저장은 개발 서버에서만 켭니다. 배포본은 데이터 파일만 읽습니다. */
const IS_EDITABLE = import.meta.env.DEV;
const STORAGE_KEY = 'portfolio-edits';
const NO_EDITS = { contents: {}, skills: {}, added: [] };

const loadEdits = () => {
  if (!IS_EDITABLE) return NO_EDITS;
  try {
    return { ...NO_EDITS, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return NO_EDITS;
  }
};

function PortfolioProvider({ children }) {
  const [edits, setEdits] = useState(loadEdits);

  useEffect(() => {
    if (!IS_EDITABLE) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(edits));
    } catch {
      /* 저장 공간을 못 쓰면 이번 방문 동안만 유지합니다. */
    }
  }, [edits]);

  const updateSectionContent = useCallback((id, content) => {
    setEdits((prev) => ({ ...prev, contents: { ...prev.contents, [id]: content } }));
  }, []);

  const updateSkill = useCallback((id, patch) => {
    setEdits((prev) => ({ ...prev, skills: { ...prev.skills, [id]: { ...prev.skills?.[id], ...patch } } }));
  }, []);

  const addSkill = useCallback((skill) => {
    setEdits((prev) =>
      prev.added.some((s) => s.name === skill.name) ? prev : { ...prev, added: [...prev.added, skill] },
    );
  }, []);

  const resetEdits = useCallback(() => setEdits(NO_EDITS), []);

  const aboutMeData = useMemo(() => applyEdits(ABOUT_ME_DATA, edits), [edits]);

  const value = useMemo(
    () => ({
      aboutMeData,
      isEditable: IS_EDITABLE,
      getHomeData: () => getHomeData(aboutMeData),
      updateSectionContent,
      updateSkill,
      addSkill,
      resetEdits,
    }),
    [aboutMeData, updateSectionContent, updateSkill, addSkill, resetEdits],
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export default PortfolioProvider;
