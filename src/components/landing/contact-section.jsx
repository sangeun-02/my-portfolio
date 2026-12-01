import { lazy, Suspense } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import { CONTACT_INFO } from '../../utils/contact-info.js';
import ContactInfoList from './contact-info-list.jsx';
import SocialLinks from './social-links.jsx';

/** 방명록(Supabase 포함)은 첫 화면을 먼저 그린 뒤 따로 불러옵니다. */
const Guestbook = lazy(() => import('./guestbook.jsx'));

/** 다크모드에서도 입력창 글씨가 잘 보이도록 카드는 MUI 테마 색(흰 배경)을 사용합니다. */
const CARD_SX = { borderRadius: 3, bgcolor: 'background.paper', color: 'text.primary' };
const CARD_CONTENT_SX = { px: { xs: 2, md: 6 }, py: { xs: 3, md: 4 } };

/** Home 의 Contact 섹션 (블루 푸터 배경): 연락처(위) → 방명록(아래) */
function ContactSection() {
  return (
    <Box
      component="section"
      id="contact"
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        background: 'var(--color-bg-footer)',
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="md" disableGutters>
        <Box sx={{ textAlign: 'center', color: 'var(--color-text-on-dark)', mb: 4 }}>
          <Box
            sx={{
              display: 'inline-block',
              px: 1.5,
              py: 0.5,
              mb: 2,
              borderRadius: 10,
              bgcolor: 'var(--color-accent)',
              color: '#1a1a1a',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            05 · CONTACT
          </Box>
          <Typography variant="h2" component="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' } }}>
            Contact
          </Typography>
          <Typography sx={{ mt: 2, fontSize: { xs: '1rem', md: '1.2rem' }, lineHeight: 1.6 }}>
            궁금한 점이나 응원의 한마디를 남겨주세요.
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Card variant="outlined" sx={CARD_SX}>
            <CardContent
              sx={{ ...CARD_CONTENT_SX, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}
            >
              <ContactInfoList contact={CONTACT_INFO} />
              <SocialLinks contact={CONTACT_INFO} />
            </CardContent>
          </Card>
          <Card variant="outlined" sx={CARD_SX}>
            <CardContent sx={CARD_CONTENT_SX}>
              <Suspense
                fallback={
                  <Box sx={{ minHeight: 360, display: 'grid', placeItems: 'center' }}>
                    <CircularProgress aria-label="방명록 불러오는 중" />
                  </Box>
                }
              >
                <Guestbook />
              </Suspense>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}

export default ContactSection;
