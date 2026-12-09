import { useState } from 'react';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { SKILL_PRESETS } from '../../utils/skill-presets.js';

/**
 * 아직 없는 기술을 골라 추가하는 버튼
 *
 * Props:
 * @param {Array} skills - 현재 스킬 목록 [Required]
 * @param {function} onAdd - (skill) => void [Required]
 *
 * Example usage:
 * <AddSkillButton skills={skills} onAdd={addSkill} />
 */
function AddSkillButton({ skills, onAdd }) {
  const [anchor, setAnchor] = useState(null);
  const options = SKILL_PRESETS.filter((preset) => !skills.some((s) => s.name === preset.name));

  return (
    <>
      <Button variant="outlined" disabled={!options.length} onClick={(e) => setAnchor(e.currentTarget)}>
        스킬 추가
      </Button>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {options.map((preset) => (
          <MenuItem
            key={preset.id}
            onClick={() => {
              onAdd(preset);
              setAnchor(null);
            }}
          >
            {preset.name} ({preset.category})
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

export default AddSkillButton;
