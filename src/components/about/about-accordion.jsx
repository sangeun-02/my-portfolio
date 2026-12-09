import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

/**
 * 소개 글을 접고 펼쳐 보는 아코디언. 첫 글은 펼친 상태로 시작합니다.
 *
 * Props:
 * @param {Array} sections - [{ id, title, content }] [Required]
 * @param {boolean} isEditable - 글 수정 칸 표시 [Optional, 기본값: false]
 * @param {function} onChange - (id, content) => void [Optional]
 *
 * Example usage:
 * <AboutAccordion sections={sections} />
 */
function AboutAccordion({ sections, isEditable = false, onChange }) {
  return (
    <Box sx={{ borderBottom: '1px solid var(--color-border)' }}>
      {sections.map(({ id, title, content }, index) => (
        <Accordion
          key={id}
          defaultExpanded={index === 0}
          disableGutters
          elevation={0}
          square
          sx={{ borderTop: '1px solid var(--color-border)', '&::before': { display: 'none' } }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            id={`${id}-header`}
            aria-controls={`${id}-content`}
            sx={{ px: 0, py: 1 }}
          >
            <Typography component="span" sx={{ fontSize: '1.25rem', fontWeight: 700 }}>
              {title}
            </Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0, pb: 4 }}>
            <Typography sx={{ maxWidth: '40em', whiteSpace: 'pre-line', wordBreak: 'keep-all' }}>
              {content}
            </Typography>
            {isEditable && (
              <TextField
                label={`${title} 수정`}
                value={content}
                onChange={(e) => onChange(id, e.target.value)}
                multiline
                minRows={3}
                fullWidth
                sx={{ mt: 3 }}
              />
            )}
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
}

export default AboutAccordion;
