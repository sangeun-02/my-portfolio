import { Link } from 'react-router-dom';
import { getShowcaseImageUrl } from '../../utils/get-thumbnail-url.js';

/**
 * '움직임 줄이기' 설정에서 보여주는 세로 카드 목록
 *
 * Props:
 * @param {object[]} projects - 프로젝트 목록 [Required]
 *
 * Example usage:
 * <CardStack projects={ projects } />
 */
function CardStack({ projects }) {
  return (
    <div className="sc-stack">
      {projects.map((project) => (
        <Link key={project.id} to={`/projects/${project.id}`} className="sc-stack__card">
          <img src={getShowcaseImageUrl(project)} alt="" loading="lazy" />
          <div className="sc-shade" />
          <div className="sc-stack__text">
            <p>{project.contribution}</p>
            <h3 className="sc-stack__name">{project.title}</h3>
            <p>{project.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default CardStack;
