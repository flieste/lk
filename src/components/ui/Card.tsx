import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function Card({ children, className = "", id }: CardProps) {
  return (
    <section id={id} className={`li-card ${className}`}>
      {children}
    </section>
  );
}
