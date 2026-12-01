import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const SOCIALS = [
  { key: 'github', label: 'GitHub', Icon: GitHubIcon },
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
];

/**
 * 동그란 SNS 아이콘 버튼 목록 (주소가 있는 항목만 표시)
 *
 * Props:
 * @param {object} contact - SNS 주소 정보 (github, instagram, linkedin) [Required]
 *
 * Example usage:
 * <SocialLinks contact={ CONTACT_INFO } />
 */
function SocialLinks({ contact }) {
  return (
    <Box className="social-links" sx={{ display: 'flex', gap: 1.5 }}>
      {SOCIALS.filter(({ key }) => contact[key]).map(({ key, label, Icon }) => (
        <IconButton
          key={key}
          href={contact[key]}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          sx={{
            width: 48,
            height: 48,
            border: '1px solid',
            borderColor: 'primary.main',
            color: 'primary.main',
            '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' },
          }}
        >
          <Icon />
        </IconButton>
      ))}
    </Box>
  );
}

export default SocialLinks;
