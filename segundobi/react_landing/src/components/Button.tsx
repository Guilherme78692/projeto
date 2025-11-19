import React from "react";
import "../styles/buttons.css";

type ButtonProps = {
  text: string;
  onClick?: () => void;
  /** mantém compatível com seu código atual */
  secondary?: boolean;
  /** "sm" | "md" | "lg" */
  size?: "sm" | "md" | "lg";
  /** botão ocupar largura toda */
  fullWidth?: boolean;
  /** botão como <a> (opcional) */
  href?: string;
  /** ícone opcional (ex.: <img .../>) */
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
};

export default function Button({
  text,
  onClick,
  secondary = false,
  size = "md",
  fullWidth = false,
  href,
  leftIcon,
  rightIcon,
  type = "button",
  className = "",
  disabled = false,
}: ButtonProps) {
  const variantClass = secondary ? "btn--secondary" : "btn--primary";
  const sizeClass = `btn--${size}`;
  const widthClass = fullWidth ? "btn--full" : "";

  const content = (
    <span className="btn__content">
      {leftIcon && <span className="btn__icon">{leftIcon}</span>}
      <span className="btn__label">{text}</span>
      {rightIcon && <span className="btn__icon">{rightIcon}</span>}
    </span>
  );

  const commonProps = {
    className: `btn ${variantClass} ${sizeClass} ${widthClass} ${className}`.trim(),
    onClick,
    "aria-label": text,
  };

  if (href) {
    return (
      <a href={href} {...commonProps} onClick={onClick as any}>
        {content}
      </a>
    );
  }

  return (
    <button {...commonProps} type={type} disabled={disabled}>
      {content}
    </button>
  );
}
