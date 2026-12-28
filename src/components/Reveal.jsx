import { useInView } from '../hooks/useInView';

export function Reveal({ children, delay = 0, className = '', as = 'div', style = {} }) {
  const [ref, isVisible] = useInView();
  const Tag = as;

  return (
    <Tag
      ref={ref}
      className={`reveal-item ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}

export function RichHeading({
  as = 'h2',
  pre,
  script,
  post,
  className = 'heading-xl',
  scriptCrimson = true,
  style = {},
}) {
  const Tag = as;
  return (
    <Tag className={className} style={style}>
      {pre}
      <span className={`script-accent ${scriptCrimson ? 'script-crimson' : ''}`.trim()}>
        {script}
      </span>
      {post}
    </Tag>
  );
}
