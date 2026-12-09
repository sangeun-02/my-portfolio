import { createContext, useContext } from 'react';

export const PortfolioContext = createContext(null);

/** PortfolioProvider 안에서 글, 스킬, 수정 함수를 꺼내 씁니다. */
export const usePortfolio = () => useContext(PortfolioContext);
