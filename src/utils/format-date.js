const formatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
});

/** ISO 문자열을 한국어 날짜/시간 표기로 바꿉니다. */
export function formatDate(isoString) {
  return formatter.format(new Date(isoString));
}
