import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'flat' | 'glass' | 'neo' | 'gradient' | 'interactive';
}

export const Card: React.FC<CardProps> & {
  Header: React.FC<CardProps>;
  Body: React.FC<CardProps>;
  Footer: React.FC<CardProps>;
} = ({ children, className = '', variant = 'default' }) => {
  const variantClass = variant !== 'default' ? `yui-card-${variant}` : '';
  return <div className={`yui-card ${variantClass} ${className}`}>{children}</div>;
};

Card.Header = ({ children, className = '' }) => (
  <div className={`yui-card-header ${className}`}>{children}</div>
);

Card.Body = ({ children, className = '' }) => (
  <div className={`yui-card-body ${className}`}>{children}</div>
);

Card.Footer = ({ children, className = '' }) => (
  <div className={`yui-card-footer ${className}`}>{children}</div>
);
