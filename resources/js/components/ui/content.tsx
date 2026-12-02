import { Link as InertiaLink } from '@inertiajs/react';
import { renderElement } from '@ui-sdk/react/primitive';
import { Separator as UiSeparator } from '@ui-sdk/react/separator';
import { CheckCircleIcon } from '@heroicons/react/20/solid';
import type { ComponentProps, ReactNode } from 'react';

import { cn, isEmpty, routerLink } from './utils';

// Flux-shaped props, styled with UI SDK's theme tokens (--ui-*) from web.css.

export function Brand({
    name,
    logo,
    logoClassName,
    href = '/',
    className,
    'aria-label': ariaLabel,
}: {
    name?: string;
    logo?: ReactNode;
    logoClassName?: string;
    href?: string;
    className?: string;
    'aria-label'?: string;
}) {
    return (
        <InertiaLink
            href={href}
            aria-label={ariaLabel}
            className={cn('me-4 flex h-10 items-center no-underline!', !isEmpty(name) && 'gap-2', className)}
        >
            {logo && (
                <div
                    className={cn(
                        'flex h-6 min-w-6 shrink-0 items-center justify-center overflow-hidden rounded-sm',
                        logoClassName,
                    )}
                >
                    {logo}
                </div>
            )}
            {!isEmpty(name) && <div className="truncate font-medium">{name}</div>}
        </InertiaLink>
    );
}

export function Card({ size, className, ...props }: { size?: 'lg' } & ComponentProps<'div'>) {
    return (
        <div
            {...props}
            className={cn(
                'rounded-[calc(var(--ui-radius)*1.5)] border border-(--ui-border) bg-(--ui-background) shadow-(--ui-shadow)',
                size === 'lg' ? 'p-8' : 'p-6',
                className,
            )}
        />
    );
}

const headingSizes = { xl: 'text-xl', lg: 'text-base', base: 'text-sm' };

export function Heading({
    size = 'base',
    level,
    className,
    ...props
}: { size?: keyof typeof headingSizes; level?: 1 | 2 | 3 | 4 } & ComponentProps<'h1'>) {
    const Tag = level ? (`h${level}` as const) : 'div';
    return (
        <Tag
            {...props}
            className={cn(
                'font-semibold tracking-tight [:where(&)]:text-(--ui-foreground)',
                headingSizes[size],
                className,
            )}
        />
    );
}

// As in Flux, defaults sit in :where() so a page's own className (like text-base) wins.
const textSizes = { lg: 'text-base', base: '[:where(&)]:text-sm', sm: 'text-xs' };
const textVariants = {
    default: '[:where(&)]:text-(--ui-muted-foreground)',
    subtle: '[:where(&)]:text-(--ui-muted-foreground) [:where(&)]:opacity-80',
};

export function Text({
    size = 'base',
    variant = 'default',
    className,
    ...props
}: { size?: keyof typeof textSizes; variant?: keyof typeof textVariants } & ComponentProps<'p'>) {
    return (
        <p {...props} className={cn('[:where(&)]:font-normal', textSizes[size], textVariants[variant], className)} />
    );
}

// web.css draws the line; `subtle` is accepted for Flux compatibility and looks the same.
export function Separator({ className }: { variant?: 'default' | 'subtle'; className?: string }) {
    return <UiSeparator className={className} />;
}

// Only the variant the kit uses: a success callout.
export function Callout({ heading, className }: { variant: 'success'; heading: ReactNode; className?: string }) {
    return (
        <div
            role="status"
            className={cn(
                'flex items-center gap-2 rounded-(--ui-radius) border border-green-600/30 bg-green-600/8 px-3 py-2.5 font-medium text-green-700 dark:text-green-300',
                className,
            )}
        >
            <CheckCircleIcon aria-hidden="true" className="size-5 shrink-0" />
            {heading}
        </div>
    );
}

// web.css styles every <a>; subtle drops the underline and mutes the colour.
const linkVariants = {
    default: '',
    subtle: 'no-underline text-(--ui-muted-foreground)! hover:text-(--ui-foreground)!',
};

export function Link({
    href,
    variant = 'default',
    external,
    className,
    children,
}: {
    href: string;
    variant?: keyof typeof linkVariants;
    external?: boolean;
    className?: string;
    children: ReactNode;
}) {
    const target = external ? '_blank' : undefined;
    return renderElement(
        'a',
        {
            href,
            target,
            rel: external ? 'noreferrer' : undefined,
            className: cn('font-medium', linkVariants[variant], className) || undefined,
            children,
        },
        routerLink({ href, target }),
    );
}
