import { useMemo, useRef, useEffect, useState, useCallback } from 'react';
import Lenis from 'lenis';
import { PROJECTS, getProjectImages } from '../data/projects';

export function ProjectsIndex({ onSelectProject }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!scrollRef.current) return;
    const contentEl = scrollRef.current.querySelector('.projects-index-inner');
    if (!contentEl) return;
    const lenis = new Lenis({
      wrapper: scrollRef.current,
      content: contentEl,
      smoothWheel: true,
    });
    let reqId;
    function raf(time) {
      lenis.raf(time);
      reqId = requestAnimationFrame(raf);
    }
    reqId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(reqId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="projects-grid-container" ref={scrollRef}>
      <div className="projects-index-inner">
        <div className="projects-list">
          {PROJECTS.map((project, idx) => {
            const previewIds = project.imageIds.slice(0, 4);
            return (
              <article key={project.id} className="project-band">
                <div className="project-band-grid">
                  <div className="project-band-pill project-band-pill--title">
                    <span className="project-band-name">{project.title}</span>
                    <span className="project-band-year">{project.year}</span>
                  </div>

                  <button
                    type="button"
                    className="project-band-pill project-band-pill--explore"
                    onClick={() => onSelectProject(project.slug)}
                  >
                    <span>Explore</span>
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="13 6 19 12 13 18"></polyline>
                    </svg>
                  </button>

                  {previewIds.map((imgId, imgIdx) => (
                    <button
                      key={imgId}
                      type="button"
                      className="project-band-image-btn"
                      onClick={() => onSelectProject(project.slug)}
                      aria-label={`Explore ${project.title}`}
                    >
                      <img
                        src={`/textures/thumbs/img${imgId}.JPG`}
                        alt={`${project.title} ${imgId}`}
                        loading="lazy"
                        decoding="async"
                        style={{ animationDelay: `${(idx * 4 + imgIdx) * 0.05}s` }}
                      />
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function ProjectDetail({ project, onBackToProjects }) {
  const scrollRef = useRef(null);
  const images = useMemo(() => getProjectImages(project), [project]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const hasMultiple = images.length > 1;

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = 0;
    const contentEl = scrollRef.current.querySelector('.project-detail-inner');
    if (!contentEl) return;
    const lenis = new Lenis({
      wrapper: scrollRef.current,
      content: contentEl,
      smoothWheel: true,
    });
    let reqId;
    function raf(time) {
      lenis.raf(time);
      reqId = requestAnimationFrame(raf);
    }
    reqId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(reqId);
      lenis.destroy();
    };
  }, [project.slug]);

  const handlePrev = useCallback(() => {
    if (!hasMultiple) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [hasMultiple, images.length]);

  const handleNext = useCallback(() => {
    if (!hasMultiple) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [hasMultiple, images.length]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePrev, handleNext]);

  const currentImage = images[currentIndex];

  return (
    <div className="projects-grid-container" ref={scrollRef}>
      <div className="project-detail-inner">
        <div className="project-carousel-stage">
          <div className="project-single-row">
            {hasMultiple && (
              <button
                type="button"
                className="project-carousel-arrow"
                onClick={handlePrev}
                aria-label="Previous image"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
            )}

            {currentImage && (
              <div className="project-single-frame">
                <img
                  key={currentImage.id}
                  src={currentImage.fullSrc}
                  alt={`${project.title} ${currentImage.id}`}
                  decoding="async"
                />
              </div>
            )}

            {hasMultiple && (
              <button
                type="button"
                className="project-carousel-arrow"
                onClick={handleNext}
                aria-label="Next image"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            )}
          </div>

          {hasMultiple && (
            <div className="project-carousel-indicator">
              <span className="project-carousel-counter">
                {String(currentIndex + 1).padStart(2, '0')} /{' '}
                {String(images.length).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>

        <section className="project-detail-header">
          <div className="project-detail-topbar">
            <button
              type="button"
              className="project-pill-btn"
              onClick={onBackToProjects}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
              <span>All Projects</span>
            </button>

            <a
              href={project.postUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-pill-btn project-pill-btn--primary"
            >
              <span>View Post</span>
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </a>
          </div>

          <div className="project-detail-info-card">
            <div className="project-detail-meta-row">
              <h2 className="project-detail-title">{project.title}</h2>
              <div className="project-detail-badges">
                <span className="project-detail-badge">{project.category}</span>
                <span className="project-detail-badge">{project.year}</span>
                <span className="project-detail-badge">
                  {String(images.length).padStart(2, '0')} Images
                </span>
              </div>
            </div>
            <p className="project-detail-description">{project.description}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
