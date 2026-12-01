const THUMBNAIL_BASE = 'https://image.thum.io/get/';

/**
 * DB 의 thumbnail_url(https://image.thum.io/get/{detail_url})에 최적화 옵션을 끼워 넣습니다.
 * - width/800: 카드에 필요한 크기만 받아 용량을 줄입니다.
 * - crop/675: 기본 화면 폭 1200px 기준 16:9
 * - noanimate: 로딩 스피너 GIF 대신 완성된 PNG 를 받습니다.
 * - maxAge/24: 24시간이 지난 캐시는 다시 촬영해 사이트 변경 사항을 반영합니다.
 */
const THUMBNAIL_OPTIONS = 'maxAge/24/width/800/crop/675/noanimate/';

export function getThumbnailUrl(thumbnailUrl) {
  return thumbnailUrl.replace(THUMBNAIL_BASE, `${THUMBNAIL_BASE}${THUMBNAIL_OPTIONS}`);
}
