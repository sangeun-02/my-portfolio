const THUMBNAIL_BASE = 'https://image.thum.io/get/';

/**
 * DB 의 thumbnail_url(https://image.thum.io/get/{detail_url})에 최적화 옵션을 끼워 넣습니다.
 * - width/800: 카드에 필요한 크기만 받아 용량을 줄입니다.
 * - crop/675: 기본 화면 폭 1200px 기준 16:9
 * - noanimate: 로딩 스피너 GIF 대신 완성된 PNG 를 받습니다.
 * - maxAge/24: 24시간이 지난 캐시는 다시 촬영해 사이트 변경 사항을 반영합니다.
 */
const THUMBNAIL_OPTIONS = 'maxAge/24/width/800/crop/675/noanimate/';

export function getThumbnailUrl(thumbnailUrl, title) {
  return getLocalImageUrl(title) ?? thumbnailUrl.replace(THUMBNAIL_BASE, `${THUMBNAIL_BASE}${THUMBNAIL_OPTIONS}`);
}

/** 직접 캡처한 이미지는 800px 판을 함께 제공해, 작은 칸에서는 작은 파일을 받게 합니다. */
export function getThumbnailSrcSet(title) {
  const large = getLocalImageUrl(title);
  return large ? `${large.replace('.webp', '-800.webp')} 800w, ${large} 1920w` : undefined;
}

/** 전체 화면 쇼케이스용 큰 썸네일 (1920×1080) */
const LARGE_OPTIONS = 'maxAge/24/viewportWidth/1920/width/1920/crop/1080/noanimate/';

/**
 * 직접 캡처해 둔 쇼케이스 이미지 (public/showcase/, 로딩 완료 후 촬영, 이모지 제거)
 * 자동 촬영은 로딩 중인 화면이 찍혀서, 여기에 있는 프로젝트는 이 이미지를 씁니다.
 */
const SHOWCASE_IMAGES = {
  'ps-station': 'showcase/ps-station.webp',
  easyvices: 'showcase/easyvices.webp',
};

function getLocalImageUrl(title) {
  const local = SHOWCASE_IMAGES[title];
  return local ? `${import.meta.env.BASE_URL}${local}` : null;
}

export function getShowcaseImageUrl({ title, thumbnail_url: thumbnailUrl }) {
  return getLocalImageUrl(title) ?? thumbnailUrl.replace(THUMBNAIL_BASE, `${THUMBNAIL_BASE}${LARGE_OPTIONS}`);
}
