import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const SOCIALS = [
  { key: 'github', label: 'GitHub', Icon: GitHubIcon },
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedInIcon },
];

/**
 * 동그란 SNS 아이콘 버튼 목록
 *
 * Props:
 * @param {object} contact - SNS 주소 정보 (github, instagram, linkedin) [Required]
 *
 * Example usage:
 * <SocialLinks contact={ CONTACT_INFO } />
 */
function SocialLinks({ contact }) {
  return (
    <Box className="social-links" sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
      {SOCIALS.map(({ key, label, Icon }) => {
        const href = contact[key];
        const title = href ? label : `${label} 준비 중`;

        return (
          <Tooltip key={key} title={title}>
            {/* 비활성 버튼에서도 Tooltip 이 동작하도록 span 으로 감쌉니다. */}
            <span>
              <IconButton
                aria-label={title}
                disabled={!href}
                {...(href && { href, target: '_blank', rel: 'noopener noreferrer' })}
                sx={{
                  width: 48,
                  height: 48,
                  border: '1px solid',
                  borderColor: href ? 'primary.main' : 'divider',
                  color: 'primary.main',
                  '&:hover': { bgcolor: 'primary.main', color: 'primary.contrastText' },
                }}
              >
                <Icon />
              </IconButton>
            </span>
          </Tooltip>
        );
      })}
    </Box>
  );
}

export default SocialLinks;
