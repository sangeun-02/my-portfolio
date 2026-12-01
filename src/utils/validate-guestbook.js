/** DB 의 check 제약조건과 같은 기준을 사용합니다. */
export const NAME_MAX_LENGTH = 20;
export const MESSAGE_MAX_LENGTH = 300;
export const EMAIL_MAX_LENGTH = 254;

const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

/** 방명록 입력값을 검사하고, 문제가 있는 필드의 안내 문구만 담아 돌려줍니다. */
export function validateGuestbook({ name, message, email }) {
  const errors = {};

  if (!name.trim()) errors.name = '이름을 입력해주세요.';
  if (!message.trim()) errors.message = '메시지를 입력해주세요.';
  if (email.trim() && !EMAIL_PATTERN.test(email.trim())) {
    errors.email = '이메일 형식을 확인해주세요.';
  }

  return errors;
}
