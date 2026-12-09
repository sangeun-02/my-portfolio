import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

const FIELDS = [
  { key: 'education', label: '학력' },
  { key: 'major', label: '전공' },
  { key: 'experience', label: '경력' },
];

/**
 * 사진과 기본 정보를 담은 프로필 카드
 *
 * Props:
 * @param {object} basicInfo - { name, education, major, experience, photo } [Required]
 * @param {boolean} isCompact - 좁은 자리용 세로 배치 [Optional, 기본값: false]
 *
 * Example usage:
 * <ProfileCard basicInfo={basicInfo} />
 */
function ProfileCard({ basicInfo, isCompact = false }) {
  const { name, photo } = basicInfo;

  return (
    <Card variant="outlined" sx={{ borderColor: 'var(--color-border)', borderRadius: 0 }}>
      <CardContent
        sx={{
          display: 'flex',
          flexDirection: isCompact ? 'column' : { xs: 'column', sm: 'row' },
          alignItems: 'center',
          gap: { xs: 3, sm: 5 },
          p: { xs: 3, md: 5 },
          '&:last-child': { pb: { xs: 3, md: 5 } },
        }}
      >
        <Avatar
          src={photo || undefined}
          alt={`${name} 프로필 사진`}
          sx={{ width: { xs: 120, md: 160 }, height: { xs: 120, md: 160 } }}
        />
        <Box sx={{ width: '100%', minWidth: 0 }}>
          <Typography component="h3" sx={{ fontSize: '2rem', fontWeight: 800, textAlign: isCompact ? 'center' : { xs: 'center', sm: 'left' } }}>
            {name}
          </Typography>
          <Box
            component="dl"
            sx={{ m: 0, mt: 2, display: 'grid', gridTemplateColumns: 'auto 1fr', columnGap: 3, rowGap: 1 }}
          >
            {FIELDS.map(({ key, label }) => (
              <Box key={key} sx={{ display: 'contents' }}>
                <Typography component="dt" sx={{ color: 'var(--color-text-secondary)' }}>
                  {label}
                </Typography>
                <Typography component="dd" sx={{ m: 0, wordBreak: 'keep-all' }}>
                  {basicInfo[key]}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ProfileCard;
