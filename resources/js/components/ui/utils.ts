import { Link as InertiaLink } from '@inertiajs/react';
import { createElement, type ReactElement, type ReactNode } from 'react';

export function cn(...classes: (string | false | null | undefined)[]) {
    return classes.filter(Boolean).join(' ');
}

export function isEmpty(node: ReactNode): node is undefined | null | false | '' {
    return node === undefined || node === null || node === false || node === '';
}

// An in-app href navigates with Inertia's Link, as FluxProvider does; other URLs stay plain <a>s.
export function routerLink({ href, target }: { href?: string; target?: string }): ReactElement | undefined {
    if (href === undefined || (target !== undefined && target !== '_self')) return undefined;
    if (/^([a-z][a-z\d+\-.]*:|\/\/|#)/i.test(href)) return undefined;
    return createElement(InertiaLink, { href });
}
