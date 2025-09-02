import { useState } from "react";
import "@styles/acordion_style.css";

interface AccordionProps {
  title: string;
  action?: React.ReactNode; // 👈 permite pasar el switch u otro control
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}

export default function Accordion({
  title,
  action,
  children,
  defaultOpen = false,
  className = "",
}: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={`accordion-container ${className}`}>
      <div className="accordion-header" onClick={() => setIsOpen(!isOpen)}>
        <span>{title}</span>
        {action && <div className="accordion-action">{action}</div>}
      </div>
      {isOpen && <div className="accordion-content">{children}</div>}
    </div>
  );
}
