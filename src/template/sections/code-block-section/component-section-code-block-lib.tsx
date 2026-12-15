"use client"

import React from 'react';
import { CodeBlockLib } from "@/molecules/code-block/code-block-lib";

export interface ComponentSectionCodeBlockProps {
    className?: string;
    /** Section title */
    title: string;
    /** Code to display */
    code: string;
    /** Component preview */
    children: React.ReactNode;
    /** Description */
    description?: string;
}

export const ComponentSectionCodeBlockLib: React.FC<ComponentSectionCodeBlockProps> = ({ className,
                                                                      title,
                                                                      code,
                                                                      children,
                                                                      description = ""
                                                                  }) => {
    return (
        <div className={className}>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="mt-4">
                <CodeBlockLib code={code}>
                    {children}
                </CodeBlockLib>
            </div>
        </div>
    );
};