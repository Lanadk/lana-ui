"use client";

import React from 'react';
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";
import { SelectControlLib } from "@/atoms/select-control/select-control-lib";
import { FormFieldLib } from "@/molecules/form-field/form-field-lib";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectLibProps {
  /** Id of the field (default: generated). */
  id?: string;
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
                                                      id,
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
      <FormFieldLib id={id} label={label} required={required} className={cn("select-wrapper", className)} labelClassName="select-label">
        {(fieldId) => (
            <SelectControlLib
                id={fieldId}
                aria-label={ariaLabel}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                required={required}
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
            </SelectControlLib>
        )}
      </FormFieldLib>
  );
};