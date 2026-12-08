import { lazy, Suspense } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import { CONTACT_INFO } from '../../utils/contact-info.js';
import SectionHeading from '../ui/section-heading.jsx';
import StayTime from '../ui/stay-time.jsx';
import ContactInfoList from './contact-info-list.jsx';
import SocialLinks from './social-links.jsx';

/** 방명록(Supabase 포함)은 첫 화면을 먼저 그린 뒤 따로 불러옵니다. */
const Guestbook = lazy(() => import('./guestbook.jsx'));

/** 다크모드에서도 입력창 글씨가 잘 보이도록 카드는 MUI 테마 색(흰 배경)을 사용합니다. */
const CARD_SX = { borderRadius: 1.5, bgcolor: 'background.paper', color: 'text.primary' };
const CARD_CONTENT_SX = { px: { xs: 2, md: 6 }, py: { xs: 3, md: 4 } };

/** Home 의 Contact 섹션 (어두운 배경): 연락처(위) → 방명록(아래) */
function ContactSection() {
  return (
    <Box
      component="section"
      id="contact"
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        background: 'var(--color-ink)',
        py: { xs: 6, md: 10 },
        px: { xs: 2, md: 3 },
      }}
    >
      <Container maxWidth="lg" disableGutters>
        <SectionHeading title="Contact" description="연락이나 의견은 방명록에 남겨 주세요." isDark />

        <Box
          component="p"
          sx={{ m: 0, mb: 4, color: 'var(--color-text-on-dark)', fontSize: 'clamp(1.25rem, 3vw, 2rem)', fontWeight: 800, wordBreak: 'keep-all' }}
        >
          <Box component="span" sx={{ color: 'var(--color-point)' }}>
            <StayTime />
          </Box>{' '}
          동안 머물러 주셨네요.
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Card variant="outlined" sx={CARD_SX}>
            <CardContent
              sx={{ ...CARD_CONTENT_SX, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 3 }}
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
