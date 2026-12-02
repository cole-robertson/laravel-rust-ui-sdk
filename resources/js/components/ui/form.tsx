import { useFormContext } from '@inertiajs/react';
import { Button as UiButton } from '@ui-sdk/react/button';
import { Checkbox as UiCheckbox, CheckboxIndicator } from '@ui-sdk/react/checkbox';
import { Field, FieldError, FieldLabel } from '@ui-sdk/react/field';
import { Input as UiInput } from '@ui-sdk/react/input';
import { PasswordInput, PasswordInputControl, PasswordInputToggle } from '@ui-sdk/react/password-input';
import type { ComponentProps, ComponentType, ReactNode } from 'react';

import { cn, routerLink } from './utils';

// Flux-shaped props on UI SDK parts. UI SDK's web.css (imported in app.css) styles them; these components
// only map props to its data-variant hooks. Fields read the Inertia <Form>'s errors by name and submit
// buttons its processing state, the way FluxProvider wires Flux's.

const buttonVariants = {
    primary: 'solid',
    outline: undefined,
    ghost: 'ghost',
    subtle: 'ghost',
} as const;

export type ButtonProps = {
    variant?: keyof typeof buttonVariants;
    size?: 'base' | 'sm';
    href?: string;
    target?: string;
    icon?: ComponentType<{ className?: string }>;
    iconTrailing?: ComponentType<{ className?: string }>;
    inset?: 'left';
    type?: 'button' | 'submit';
    className?: string;
    children?: ReactNode;
    onClick?: () => void;
    'aria-label'?: string;
};

export function Button({
    variant = 'outline',
    size = 'base',
    href,
    target,
    icon: Icon,
    iconTrailing: IconTrailing,
    inset,
    type = 'button',
    className,
    children,
    ...props
}: ButtonProps) {
    const processing = useFormContext()?.processing;

    return (
        <UiButton
            {...props}
            data-variant={buttonVariants[variant]}
            data-size={size}
            type={href === undefined ? type : undefined}
            disabled={href === undefined && type === 'submit' && processing}
            render={
                href === undefined
                    ? undefined
                    : (routerLink({ href, target }) ?? <a href={href} target={target} rel="noreferrer" />)
            }
            className={cn('no-underline', inset === 'left' && '-ms-2', className)}
        >
            {Icon && <Icon aria-hidden="true" />}
            {children}
            {IconTrailing && <IconTrailing aria-hidden="true" />}
        </UiButton>
    );
}

function useServerError(name: string) {
    const form = useFormContext();
    const error = form?.errors[name];
    return { error, clear: () => error && form?.clearErrors(name) };
}

export type InputProps = {
    name: string;
    label: string;
    type?: 'text' | 'email' | 'password';
    viewable?: boolean;
    variant?: 'outline' | 'filled';
} & Omit<ComponentProps<typeof UiInput>, 'name' | 'type' | 'className'>;

export function Input({
    name,
    label,
    type = 'text',
    viewable,
    variant = 'outline',
    required,
    autoComplete,
    ...props
}: InputProps) {
    const { error, clear } = useServerError(name);
    const filled = variant === 'filled' ? 'bg-(--ui-muted)' : undefined;

    return (
        <Field name={name} invalid={error ? true : undefined}>
            <FieldLabel>{label}</FieldLabel>
            {viewable ? (
                <PasswordInput
                    required={required}
                    autoComplete={autoComplete as 'current-password' | 'new-password'}
                    onValueChange={clear}
                    className={filled}
                >
                    <PasswordInputControl placeholder={props.placeholder} autoFocus={props.autoFocus} />
                    <PasswordInputToggle aria-label="Toggle password visibility" />
                </PasswordInput>
            ) : (
                <UiInput
                    {...props}
                    type={type}
                    required={required}
                    autoComplete={autoComplete}
                    onValueChange={clear}
                    className={filled}
                />
            )}
            {error ? <FieldError match>{error}</FieldError> : <FieldError />}
        </Field>
    );
}

export function Checkbox({ name, label }: { name: string; label: string }) {
    return (
        <label>
            <UiCheckbox name={name}>
                <CheckboxIndicator />
            </UiCheckbox>
            {label}
        </label>
    );
}
