import React from "react";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "gold";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-sans uppercase tracking-luxury text-[10px] sm:text-xs font-semibold px-6 sm:px-8 py-3.5 sm:py-4 transition-luxury rounded-none text-center cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-charcoal text-cream hover:bg-gold hover:text-charcoal border border-charcoal hover:border-gold",
    secondary:
      "bg-transparent text-charcoal border border-charcoal/25 hover:border-gold-dark hover:text-gold-dark",
    gold:
      "bg-gold text-charcoal border border-gold hover:bg-gold-dark hover:border-gold-dark hover:text-cream",
  };

  const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedStyles} disabled={disabled}>
      {children}
    </button>
  );
}
