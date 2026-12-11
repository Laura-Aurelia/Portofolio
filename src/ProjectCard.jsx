import React, {useState} from 'react';

function RepositoryLink({url, label}) {
  return url
    ? <a className="project-link" href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a>
    : <span className="project-link pending" aria-disabled="true">{label} · Coming soon</span>;
}

export function ProjectCard({project, number}) {
  const {name, screenshot, screenshotAlt, mockup, mockupAlt, githubUrl, designUrl} = project;
  const [selected, setSelected] = useState(0);
  const posters = project.posters || [];
  const poster = !screenshot && posters[selected];
  const image = screenshot || (poster ? '/projects/' + poster.file : mockup);
  const kind = screenshot ? 'Project screenshot' : poster ? 'Project poster' : 'Concept mockup';
  return <article>
    <figure className={'project-preview' + (poster ? ' poster-preview' : '')}>
      {poster && posters.length > 1 && <div className="poster-picker" role="group" aria-label="Choose project poster">
        {posters.map((item, i) => <button key={item.file} type="button" onClick={() => setSelected(i)} aria-pressed={selected === i}>{item.label}</button>)}
      </div>}
      <a href={image} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${kind.toLowerCase()} for ${poster?.label || name}`}>
        <img src={image} alt={screenshot ? screenshotAlt || name : poster?.alt || mockupAlt} width={poster?.width || 600} height={poster?.height || 300} loading="lazy"/>
      </a>
      <figcaption>{kind}</figcaption>
    </figure>
    <div className="project-meta mono"><span>TRACK {number}</span><span>SIDE {project.side}</span></div>
    <h3>{name}</h3><p>{project.type}</p>
    <details><summary>Project notes</summary><strong>{project.role}</strong><p>{project.story}</p><p>{project.result}</p>{project.tech && <small>{project.tech}</small>}</details>
    <div className="project-links">
      <RepositoryLink url={githubUrl} label={project.schoolGithubUrl !== undefined && githubUrl ? 'Florist GitHub' : 'GitHub'}/>
      {project.schoolGithubUrl && <RepositoryLink url={project.schoolGithubUrl} label="School GitHub"/>}
      {designUrl && <a className="project-link" href={designUrl} target="_blank" rel="noopener noreferrer">View design ↗</a>}
    </div>
  </article>;
}
