/** 밀리초를 HH:MM:SS 로 바꿉니다. 음수는 0 으로 봅니다. */
export function formatDuration(ms) {
  const total = Math.floor(Math.max(ms, 0) / 1000);
  return [Math.floor(total / 3600), Math.floor(total / 60) % 60, total % 60]
    .map((value) => String(value).padStart(2, '0'))
    .join(':');
}
