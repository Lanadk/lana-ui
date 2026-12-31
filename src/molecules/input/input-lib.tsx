"use client";

import React from 'react';
import { cn } from "@/_core/utils/cn";
import { InputControlLib } from "@/atoms/input-control/input-control-lib";
import { FormFieldLib } from "@/molecules/form-field/form-field-lib";

export interface InputLibProps {
    className?: string;
  /** Id of the field (default: generated). */
  id?: string;
  /** Optional label shown above the input */
  label?: string;
  /** Example shown while the field is empty. */
  placeholder?: string;
  /** Text of the field. */
  value: string;
  /** Callback when the value changes */
  onChange: (value: string) => void;
  /** `search`: search keyboard and clear button. `date`: the browser's date picker, with values as YYYY-MM-DD. */
  type?: 'text' | 'search' | 'date';
  /** Earliest day offered (`date`). */
  min?: string;
  /** Latest day offered (`date`). */
  max?: string;
  /** Accessible name when no label is shown. */
  ariaLabel?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Required field */
  required?: boolean;
}

export const InputLib: React.FC<InputLibProps> = ({ className,
                                                    id,
                                                    label,
                                                    placeholder = '',
                                                    value,
                                                    type = 'text',
                                                    min,
                                                    max,
                                                    ariaLabel,
                                                    onChange,
                                                    disabled = false,
                                                    required = false
                                                  }) => {
  return (
      <FormFieldLib id={id} label={label} required={required} className={cn("input-wrapper", className)} labelClassName="input-label">
        {(fieldId) => (
            <InputControlLib
                id={fieldId}
                type={type}
                min={min}
                max={max}
                aria-label={ariaLabel}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                disabled={disabled}
                required={required}
            />
        )}
      </FormFieldLib>
  );
};