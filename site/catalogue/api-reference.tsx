import api from "virtual:component-api";
import { InlineCode } from "@/_demo/demo-page";
import type { ApiProp } from "../component-api";

function PropsTable({ props, name }: { props: ApiProp[]; name: string }) {
    return (
        <table className="site-props">
            <caption className="sr-only">Props of {name}</caption>
            <thead><tr><th scope="col">Name</th><th scope="col">Type</th><th scope="col">Default</th><th scope="col">Description</th></tr></thead>
            <tbody>
                {props.map((prop) => (
                    <tr key={prop.name}>
                        <th scope="row"><code>{prop.name}</code>{prop.required && <span className="site-props__required">required</span>}</th>
                        <td data-label="Type"><code>{prop.type}</code></td>
                        <td data-label="Default">{prop.defaultValue ? <code>{prop.defaultValue}</code> : <span className="site-props__none" aria-label="none">–</span>}</td>
                        <td>{prop.description && <InlineCode>{prop.description}</InlineCode>}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

/** Props read from the types of the library when the site is built. */
export default function ApiReference({ path }: { path: string }) {
    const page = api[path];
    if (!page) return null;
    // `LazyXLib` has the props of `XLib`: one table for both.
    const isLazyTwin = (name: string) => name.startsWith("Lazy") && page.components.some((other) => `Lazy${other.name}` === name);
    const components = page.components.filter(({ name }) => !isLazyTwin(name));
    const manyComponents = components.length > 3;

    return (
        <>
            {components.map((component) => {
                const lazy = page.components.find(({ name }) => name === `Lazy${component.name}`);
                const content = (
                    <>
                        {component.description && <p><InlineCode>{component.description}</InlineCode></p>}
                        {lazy && <p>Same props for <code className="site-code">{lazy.name}</code>, whose code is only downloaded when it is shown.</p>}
                        {component.props.length > 0 && <PropsTable props={component.props} name={component.name} />}
                        {component.acceptsNative && <p className="site-props__note">Also accepts the native attributes of the element it renders.</p>}
                    </>
                );
                return manyComponents ? (
                    <details key={component.name} className="site-details">
                        <summary>{component.name}</summary>
                        {content}
                    </details>
                ) : (
                    <div key={component.name} className="site-api">
                        <h3>{component.name}</h3>
                        {content}
                    </div>
                );
            })}

            {page.functions.length > 0 && (
                <div className="site-api">
                    <h3>Functions</h3>
                    <dl>
                        {page.functions.map((fn) => (
                            <div key={fn.name}><dt><code>{fn.signature}</code></dt><dd><InlineCode>{fn.description}</InlineCode></dd></div>
                        ))}
                    </dl>
                </div>
            )}

            {page.types.length > 0 && (
                <div className="site-api">
                    <h3>Types</h3>
                    {page.types.map((type) => (
                        <details key={type.name} className="site-details">
                            <summary>{type.name}</summary>
                            {type.description && <p><InlineCode>{type.description}</InlineCode></p>}
                            <PropsTable props={type.props} name={type.name} />
                        </details>
                    ))}
                </div>
            )}
        </>
    );
}
