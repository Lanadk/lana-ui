"use client"

import { useState } from "react";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";
import { getButtonSections } from "@/atoms/button/button-lib.constants";
import {PageContentLib} from "@/template/page-content/page-content-lib";
import {
    ComponentSectionCodeBlockLib
} from "@/template/sections/code-block-section/component-section-code-block-lib";

export default function ButtonPage() {
    const [message, setMessage] = useState('');
    const sections = getButtonSections(message, setMessage);

    return (
        <div>
            <PageHeaderLib
                title="Button"
                subtitle="Button component with its variants and options"
            />

            <PageContentLib>
                {sections.map((section, index) => (
                    <ComponentSectionCodeBlockLib
                        key={index}
                        title={section.title}
                        code={section.code}
                    >
                        {section.component}
                    </ComponentSectionCodeBlockLib>
                ))}
            </PageContentLib>
        </div>
    );

    /*  Without DATA DRIVEN:

        <div>
            <PageHeaderLib
                title="Button"
                subtitle="Button component with its variants and options"
            />

            <div className="space-y-8"> --> Template for the Page Content

                This is a section key=1
                <div>
                    <h3>Variants</h3> This is a title for section 1
                    <div className="mt-4">
                        <CodeBlock code={BUTTON_CODE_VARIANTS}> this is a composantSectionCodeBlock for section 1 with input: code = BUTTON_CODE_VARIANTS
                            <div className="flex gap-4 flex-wrap"> this is the component injected into the code block
                                <ButtonLib text="Primary" variant="primary" />
                                <ButtonLib text="Secondary" variant="secondary" />
                                <ButtonLib text="Tertiary" variant="tertiary" />
                            </div>
                        </CodeBlock>
                    </div>
                </div>
                end of the section

                <div>
                    <h3>Sizes</h3>
                    <div className="mt-4">
                        <CodeBlock code={BUTTON_CODE_SIZES}>
                            <div className="flex gap-4 items-center flex-wrap">
                                <ButtonLib text="Small" size="small" />
                                <ButtonLib text="Medium" size="medium" />
                                <ButtonLib text="Large" size="large" />
                            </div>
                        </CodeBlock>
                    </div>
                </div>

                <div>
                    <h3>With Icon (Lucide)</h3>
                    <div className="mt-4">
                        <CodeBlock code={BUTTON_CODE_LUCIDE_ICON}>
                            <ButtonLib text="Add" icon={Plus}/>
                        </CodeBlock>
                    </div>
                </div>

                <div>
                    <h3>With Icon (React Icons)</h3>
                    <div className="mt-4">
                        <CodeBlock code={BUTTON_CODE_REACT_ICON}>
                            <ButtonLib text="Profile" icon={FaUser}/>
                        </CodeBlock>
                    </div>
                </div>

                <div>
                    <h3>With onClick</h3>
                    <div className="mt-4">
                        <CodeBlock code={BUTTON_CODE_ON_CLICK}>
                            <div className="space-y-2">
                                <ButtonLib
                                    text="Click Me"
                                    variant="primary"
                                    onClick={() => setMessage('Button clicked!')}
                                />
                                {message && (
                                    <p className="text-sm">{message}</p>
                                )}
                            </div>
                        </CodeBlock>
                    </div>
                </div>
            </div>
        </div>

     */
}