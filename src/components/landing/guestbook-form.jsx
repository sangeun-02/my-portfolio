import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import {
  EMAIL_MAX_LENGTH,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  validateGuestbook,
} from '../../utils/validate-guestbook.js';

const INITIAL_VALUES = { name: '', email: '', message: '' };

/**
 * 방명록 작성 폼
 *
 * Props:
 * @param {function} onSubmit - 입력값을 저장하고 성공 여부(boolean)를 돌려주는 비동기 함수 [Required]
 *
 * Example usage:
 * <GuestbookForm onSubmit={ addEntry } />
 */
function GuestbookForm({ onSubmit }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = ({ target }) => {
    setValues((prev) => ({ ...prev, [target.name]: target.value }));
    setErrors((prev) => ({ ...prev, [target.name]: undefined }));
    setResult(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const nextErrors = validateGuestbook(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    let isSaved = false;
    try {
      isSaved = await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }

    if (isSaved) setValues(INITIAL_VALUES);
    setResult(
      isSaved
        ? { severity: 'success', text: '방명록이 등록되었습니다. 감사합니다!' }
        : { severity: 'error', text: '등록에 실패했습니다. 잠시 후 다시 시도해주세요.' },
    );
  };

  return (
    <Box
      component="form"
      className="guestbook-form"
      noValidate
      onSubmit={handleSubmit}
      sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
    >
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
        <TextField
          name="name"
          label="이름"
          required
          fullWidth
          size="small"
          value={values.name}
          onChange={handleChange}
          error={Boolean(errors.name)}
          helperText={errors.name}
          slotProps={{ htmlInput: { maxLength: NAME_MAX_LENGTH } }}
        />
        <TextField
          name="email"
          type="email"
          label="이메일 (선택)"
          fullWidth
          size="small"
          value={values.email}
          onChange={handleChange}
          error={Boolean(errors.email)}
          helperText={errors.email || '공개되지 않아요.'}
          slotProps={{ htmlInput: { maxLength: EMAIL_MAX_LENGTH } }}
        />
      </Box>
      <TextField
        name="message"
        label="메시지"
        required
        fullWidth
        multiline
        minRows={3}
        value={values.message}
        onChange={handleChange}
        error={Boolean(errors.message)}
        helperText={errors.message || `${values.message.length} / ${MESSAGE_MAX_LENGTH}`}
        slotProps={{ htmlInput: { maxLength: MESSAGE_MAX_LENGTH } }}
      />
      {result && <Alert severity={result.severity}>{result.text}</Alert>}
      <Button
        type="submit"
        variant="contained"
        disableElevation
        loading={isSubmitting}
        sx={{ alignSelf: { xs: 'stretch', sm: 'flex-end' }, minHeight: 44, px: 4 }}
      >
        남기기
      </Button>
    </Box>
  );
}

export default GuestbookForm;
