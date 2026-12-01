import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

/**
 * 아이콘 + 텍스트로 정렬한 연락처 목록
 *
 * Props:
 * @param {object} contact - 연락처 정보 (email, location, github) [Required]
 *
 * Example usage:
 * <ContactInfoList contact={ CONTACT_INFO } />
 */
function ContactInfoList({ contact }) {
  const items = [
    {
      key: 'email',
      Icon: EmailOutlinedIcon,
      label: '이메일',
      text: contact.email,
      href: contact.email && `mailto:${contact.email}`,
    },
    {
      key: 'github',
      Icon: GitHubIcon,
      label: 'GitHub',
      text: contact.github.replace('https://', ''),
      href: contact.github,
    },
    {
      key: 'location',
      Icon: LocationOnOutlinedIcon,
      label: '위치',
      text: contact.location,
    },
  ];

  return (
    <Box
      component="ul"
      className="contact-info"
      sx={{ listStyle: 'none', m: 0, p: 0, display: 'inline-flex', flexDirection: 'column', gap: 2, maxWidth: '100%' }}
    >
      {items.map(({ key, Icon, label, text, href }) => (
        <Box
          component="li"
          key={key}
          className="contact-info__item"
          sx={{ display: 'flex', alignItems: 'center', gap: 2, textAlign: 'left' }}
        >
          <Icon color="primary" titleAccess={label} />
          <Box sx={{ minWidth: 0, overflowWrap: 'anywhere' }}>
            {href ? (
              <Link
                href={href}
                underline="hover"
                {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {text}
              </Link>
            ) : (
              <Box component="span" sx={{ color: text ? 'text.primary' : 'text.secondary' }}>
                {text || `${label} 준비 중`}
              </Box>
            )}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export default ContactInfoList;
