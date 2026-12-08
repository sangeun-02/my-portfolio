import { Link } from 'react-router-dom';

/**
 * 프로젝트 역할, 이름, 설명, 상세 보기 링크
 *
 * Props:
 * @param {object} project - projects 테이블의 한 행 [Required]
 * @param {string} className - 추가 클래스 [Optional, 기본값: '']
 *
 * Example usage:
 * <ProjectCaption project={ project } />
 */
function ProjectCaption({ project, className = '' }) {
  return (
    <div className={`sc-caption ${className}`}>
      <p className="sc-caption__role">{project.contribution}</p>
      <h3 className="sc-caption__title">{project.title}</h3>
      <p className="sc-caption__description">{project.description}</p>
      <Link className="sc-caption__link" to={`/projects/${project.id}`}>
        상세 보기
      </Link>
    </div>
  );
}

export default ProjectCaption;
