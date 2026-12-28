"use client";

import React from 'react';
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectLibProps {
  /** Optional label shown above the select */
  label?: string;
  /** Options list */
  options: SelectOption[];
  /** Selected value */
  value: string;
  /** Callback when the value changes */
  onChange: (value: string) => void;
  /** Accessible name when no label is shown. */
  ariaLabel?: string;
  /** Placeholder (first, disabled option); empty, the option does not exist. */
  placeholder?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
  className?: string;
}

export const SelectLib: React.FC<SelectLibProps> = ({
                                                      label,
                                                      ariaLabel,
                                                      options,
                                                      value,
                                                      onChange,
                                                      placeholder,
                                                      disabled = false,
                                                      required = false,
                                                      className,
                                                    }) => {
  const labels = useLanaLabels().select;
  placeholder ??= labels.placeholder;
  return (
      <div className={cn("select-wrapper", className)}>
        {label && (
            <label className="select-label">
              {label}
              {required && <span className="select-required">*</span>}
            </label>
        )}
        <select
            aria-label={ariaLabel}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            required={required}
            className="select-lib"
        >
          {placeholder !== "" && (
              <option value="" disabled>
                {placeholder}
              </option>
          )}
          {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
          ))}
        </select>
      </div>
  );
};