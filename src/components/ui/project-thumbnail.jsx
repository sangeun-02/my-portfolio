import { useState } from 'react';
import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import { getThumbnailSrcSet, getThumbnailUrl } from '../../utils/get-thumbnail-url.js';

/**
 * 16:9 프로젝트 썸네일 (로딩 중 스켈레톤, 실패 시 안내 문구)
 *
 * Props:
 * @param {string} thumbnailUrl - DB 의 thumbnail_url [Required]
 * @param {string} title - 프로젝트 이름 (대체 텍스트용) [Required]
 * @param {boolean} isPriority - 첫 화면 이미지라 바로 불러올지 여부 [Optional, 기본값: false]
 * @param {string} sizes - 화면에서 차지하는 폭 [Optional, 기본값: 카드 목록 기준]
 *
 * Example usage:
 * <ProjectThumbnail thumbnailUrl={ project.thumbnail_url } title={ project.title } isPriority />
 */
function ProjectThumbnail({ thumbnailUrl, title, isPriority = false, sizes = '(min-width: 900px) 330px, (min-width: 600px) 240px, 100vw' }) {
  const [status, setStatus] = useState('loading');

  return (
    <Box
      className="project-thumbnail"
      sx={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', overflow: 'hidden', bgcolor: 'grey.100' }}
    >
      {status === 'loading' && (
        <Skeleton variant="rectangular" animation="wave" sx={{ position: 'absolute', inset: 0, height: '100%' }} />
      )}
      {status === 'error' ? (
        <Box sx={{ height: '100%', display: 'grid', placeItems: 'center', color: 'text.secondary' }}>
          미리보기를 불러오지 못했습니다
        </Box>
      ) : (
        <Box
          component="img"
          className="project-thumbnail__image"
          sizes={sizes}
          srcSet={getThumbnailSrcSet(title)}
          src={getThumbnailUrl(thumbnailUrl, title)}
          alt={`${title} 사이트 미리보기`}
          width={800}
          height={450}
          loading={isPriority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          sx={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
            opacity: status === 'loaded' ? 1 : 0,
            transition: 'opacity 0.3s ease, transform 0.3s ease',
          }}
        />
      )}
    </Box>
  );
}

export default ProjectThumbnail;
