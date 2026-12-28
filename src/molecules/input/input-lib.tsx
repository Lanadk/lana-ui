import React from 'react';
import { cn } from "@/_core/utils/cn";

export interface InputLibProps {
    className?: string;
  /** Optional label shown above the input */
  label?: string;
  /** Placeholder de l'input */
  placeholder?: string;
  /** Valeur de l'input */
  value: string;
  /** Callback when the value changes */
  onChange: (value: string) => void;
  /** `search`: search keyboard and clear button. */
  type?: 'text' | 'search';
  /** Accessible name when no label is shown. */
  ariaLabel?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
}

export const InputLib: React.FC<InputLibProps> = ({ className,
                                                    label,
                                                    placeholder = '',
                                                    value,
                                                    type = 'text',
                                                    ariaLabel,
                                                    onChange,
                                                    disabled = false,
                                                    required = false
                                                  }) => {
  return (
      <div className={cn("input-wrapper", className)}>
        {label && (
            <label className="input-label">
              {label}
              {required && <span className="input-required">*</span>}
            </label>
        )}
        <input
            type={type}
            aria-label={ariaLabel}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            className="input-lib"
        />
      </div>
  );
};