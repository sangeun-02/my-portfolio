/** 필요한 아이콘만 가져와야 번들에서 나머지가 제거됩니다. */
import {
  siAngular, siCss, siFigma, siGit, siHtml5, siJavascript, siMongodb, siNodedotjs,
  siOpenjdk, siPython, siReact, siTypescript, siVuedotjs,
} from 'simple-icons';

export const SKILL_ICONS = {
  html: siHtml5,
  css: siCss,
  javascript: siJavascript,
  react: siReact,
  figma: siFigma,
  vue: siVuedotjs,
  angular: siAngular,
  typescript: siTypescript,
  nodejs: siNodedotjs,
  python: siPython,
  java: siOpenjdk,
  git: siGit,
  'react-native': siReact,
  mongodb: siMongodb,
};

/** 로고가 없는 기술은 글자로 표시합니다. */
export const SKILL_LETTERS = { photoshop: 'Ps', illustrator: 'Ai' };
