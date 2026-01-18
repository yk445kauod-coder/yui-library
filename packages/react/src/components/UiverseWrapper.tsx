import React, { useEffect, useRef } from 'react';

interface UiverseWrapperProps {
  html: string;
  css: string;
  config?: {
    text?: string;
    colors?: Record<string, string>;
    style?: React.CSSProperties;
  };
  className?: string;
}

export const UiverseWrapper: React.FC<UiverseWrapperProps> = ({ html, css, config, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && config) {
      const el = containerRef.current.firstElementChild as HTMLElement;
      if (el) {
        if (config.text) el.innerText = config.text;
        if (config.colors) {
          Object.keys(config.colors).forEach(key => {
            el.style.setProperty(`--${key}`, config.colors[key]);
          });
        }
        if (config.style) {
          Object.assign(el.style, config.style);
        }
      }
    }
  }, [config, html]);

  return (
    <div className={`yui-uiverse-container ${className}`}>
      <style>{css}</style>
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
};
