/** 쇼케이스 장면을 캔버스에 그립니다. 회전 카드 뒷면과 프로젝트 전환이 함께 씁니다. */
import { getShowcaseImageUrl } from './get-thumbnail-url.js';
import { getCircle, getPlacement, getScene } from './showcase-scenes.js';

const PHONE_RATIO = 390 / 844;
const BROWSER_RATIO = 16 / 9;
const POINT_COLOR = '#f4281f';

/** 장면에 필요한 그림을 불러옵니다. 한 장이 도착할 때마다 onLoad 를 부릅니다. */
export function loadScene(project, onLoad) {
  const scene = getScene(project);
  const images = scene.devices.map(({ shot }) => {
    const image = new Image();
    image.onload = onLoad;
    image.src = shot ? `${import.meta.env.BASE_URL}${shot}` : getShowcaseImageUrl(project);
    return image;
  });

  return {
    scene,
    images,
    dispose: () => images.forEach((image) => {
      image.onload = null;
    }),
  };
}

/** 화면 영역을 그림으로 채웁니다. 위쪽을 기준으로 자릅니다. */
function drawScreen(ctx, image, x, y, width, height) {
  ctx.fillStyle = '#e9edf3';
  ctx.fillRect(x, y, width, height);
  if (!image.complete || image.naturalWidth === 0) return;

  const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const sourceWidth = width / scale;
  const sourceHeight = height / scale;
  ctx.drawImage(image, (image.naturalWidth - sourceWidth) / 2, 0, sourceWidth, sourceHeight, x, y, width, height);
}

function fillBody(ctx, width, height, radius, color) {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 24;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(-width / 2, -height / 2, width, height, radius);
  ctx.fill();
  ctx.restore();
}

function drawPhone(ctx, image, height) {
  const width = height * PHONE_RATIO;
  const bezel = width * 0.035;
  fillBody(ctx, width + bezel * 2, height + bezel * 2, width * 0.15, '#0a0b0e');
  ctx.beginPath();
  ctx.roundRect(-width / 2, -height / 2, width, height, width * 0.12);
  ctx.clip();
  drawScreen(ctx, image, -width / 2, -height / 2, width, height);
}

function drawBrowser(ctx, image, width) {
  const screenHeight = width / BROWSER_RATIO;
  const bar = width * 0.045;
  const height = screenHeight + bar;
  const radius = width * 0.018;
  fillBody(ctx, width, height, radius, '#ffffff');
  ctx.beginPath();
  ctx.roundRect(-width / 2, -height / 2, width, height, radius);
  ctx.clip();
  drawScreen(ctx, image, -width / 2, -height / 2 + bar, width, screenHeight);
  ['#f4281f', '#d4d7de', '#d4d7de'].forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(-width / 2 + bar * (0.6 + index * 0.55), -height / 2 + bar / 2, bar * 0.16, 0, Math.PI * 2);
    ctx.fill();
  });
}

/**
 * (0,0)~(vw,vh) 에 장면을 그립니다. t 는 조립 진행률(0~1)입니다.
 * reveal 을 주면 원만 t 를 따라 커지고, 기기는 제자리에서 reveal(0~1)만큼 서서히 나타납니다.
 */
export function drawScene(ctx, { scene, images }, vw, vh, t, reveal) {
  const isFading = reveal !== undefined;
  const aspect = vw / vh;

  ctx.fillStyle = scene.background;
  ctx.fillRect(0, 0, vw, vh);

  const circle = getCircle(t, aspect);
  const radius = circle.radius * Math.min(vw, vh);
  ctx.fillStyle = POINT_COLOR;
  ctx.beginPath();
  ctx.arc(circle.x * vw, circle.y * vh, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(244, 40, 31, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(circle.x * vw, circle.y * vh, radius * 1.28, 0, Math.PI * 2);
  ctx.stroke();

  scene.devices.forEach((device, index) => {
    const placement = getPlacement(device, isFading ? 1 : t, aspect);
    if (isFading) {
      placement.alpha = reveal;
      placement.scale = 0.96 + 0.04 * reveal;
    }
    if (placement.alpha === 0) return;

    ctx.save();
    ctx.globalAlpha = placement.alpha;
    ctx.translate(placement.x * vw, placement.y * vh);
    ctx.rotate((placement.rotate * Math.PI) / 180);
    ctx.scale(placement.scale, placement.scale);
    if (device.kind === 'phone') drawPhone(ctx, images[index], placement.size * vh);
    else drawBrowser(ctx, images[index], Math.min(placement.size * vw, vh * 0.95));
    ctx.restore();
  });
}
