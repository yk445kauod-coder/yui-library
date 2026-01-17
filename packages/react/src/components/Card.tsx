import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> & {
  Header: React.FC<CardProps>;
  Body: React.FC<CardProps>;
  Footer: React.FC<CardProps>;
} = ({ children, className = '' }) => {
  return <div className={`yui-card ${className}`}>{children}</div>;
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
