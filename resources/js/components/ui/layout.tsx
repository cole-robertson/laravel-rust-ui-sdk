import { ChevronDownIcon } from '@heroicons/react/16/solid';
import { ViewColumnsIcon } from '@heroicons/react/24/outline';
import { router, usePage } from '@inertiajs/react';
import { Avatar, AvatarFallback } from '@ui-sdk/react/avatar';
import {
    createDrawerController,
    Drawer,
    DrawerBackdrop,
    DrawerClose,
    DrawerContent,
    DrawerTitle,
} from '@ui-sdk/react/drawer';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu';
import { renderElement } from '@ui-sdk/react/primitive';
import {
    createContext,
    useContext,
    useState,
    type ComponentProps,
    type ComponentType,
    type ReactElement,
    type ReactNode,
} from 'react';

import { Brand } from './content';
import { Button, type ButtonProps } from './form';
import { cn, routerLink } from './utils';

// Flux-shaped page shell (Sidebar, Header, Main) and Dropdown on UI SDK parts, styled with UI SDK's theme
// tokens. Elements carry data-flux-* attributes, so the page grid in app.css and the layout's
// in-data-flux-* classes work as in the official kit. On desktop the sidebar is a sticky column that collapses
// to icons; on phones it is a UI SDK Drawer.

type Icon = ComponentType<{ className?: string }>;

const mobileSidebar = /* @__PURE__ */ createDrawerController();
const SidebarContext = /* @__PURE__ */ createContext({ mobile: false, collapsed: false, toggle: () => {} });

function SidebarRoot({
    collapsible,
    className,
    children,
}: {
    sticky?: boolean;
    collapsible?: boolean;
    className?: string;
    children: ReactNode;
}) {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <>
            <SidebarContext value={{ mobile: false, collapsed, toggle: () => setCollapsed((value) => !value) }}>
                <div
                    data-flux-sidebar=""
                    data-flux-sidebar-on-desktop=""
                    data-flux-sidebar-collapsed-desktop={collapsible && collapsed ? '' : undefined}
                    className={cn(
                        'sticky top-0 z-1 flex max-h-dvh w-64 flex-col gap-4 overflow-y-auto overscroll-contain p-4 [grid-area:sidebar] max-lg:hidden',
                        'data-flux-sidebar-collapsed-desktop:w-14 data-flux-sidebar-collapsed-desktop:px-2',
                        className,
                    )}
                >
                    {children}
                </div>
            </SidebarContext>

            <SidebarContext value={{ mobile: true, collapsed: false, toggle: () => mobileSidebar.close() }}>
                <Drawer side="start" preventEdgeSwipe controller={mobileSidebar}>
                    <DrawerBackdrop className="bg-black/20" />
                    <DrawerContent
                        data-flux-sidebar=""
                        data-flux-sidebar-on-mobile=""
                        className={cn('h-dvh max-h-dvh w-64 overflow-y-auto p-4', className)}
                    >
                        <DrawerTitle className="sr-only">Navigation</DrawerTitle>
                        {children}
                    </DrawerContent>
                </Drawer>
            </SidebarContext>
        </>
    );
}

function SidebarHeader({ children }: { children: ReactNode }) {
    return <div className="flex min-h-10 items-center justify-between gap-2">{children}</div>;
}

function SidebarBrand(props: ComponentProps<typeof Brand>) {
    const { collapsed } = useContext(SidebarContext);

    return (
        <Brand
            {...props}
            name={collapsed ? undefined : props.name}
            aria-label={collapsed ? props.name : undefined}
            className="me-0 min-w-0 px-2 in-data-flux-sidebar-collapsed-desktop:hidden"
        />
    );
}

const collapseIcon = <ViewColumnsIcon aria-hidden="true" className="size-5" />;

const collapseButton =
    'inline-flex size-9 cursor-pointer items-center justify-center rounded-(--ui-radius) text-(--ui-muted-foreground) hover:bg-(--ui-muted) hover:text-(--ui-foreground) rtl:rotate-180';

function SidebarCollapse({ className }: { className?: string }) {
    const { mobile, collapsed, toggle } = useContext(SidebarContext);
    const button = mobile ? (
        <DrawerClose aria-label="Toggle sidebar" data-variant="ghost" className={collapseButton}>
            {collapseIcon}
        </DrawerClose>
    ) : (
        <button
            type="button"
            aria-label="Toggle sidebar"
            aria-expanded={!collapsed}
            onClick={toggle}
            className={collapseButton}
        >
            {collapseIcon}
        </button>
    );

    return <div className={cn('flex h-8 w-10 shrink-0 items-center justify-center', className)}>{button}</div>;
}

function SidebarToggle({ className, ...props }: Omit<ButtonProps, 'variant' | 'onClick'>) {
    return (
        <Button
            variant="subtle"
            aria-label="Toggle sidebar"
            {...props}
            className={cn('shrink-0', className)}
            onClick={() => void mobileSidebar.open()}
        />
    );
}

function SidebarNav({ children }: { children: ReactNode }) {
    return <nav className="flex min-h-auto flex-col overflow-visible">{children}</nav>;
}

function SidebarSpacer() {
    return <div className="pointer-events-none flex-1" />;
}

function SidebarItem({
    icon: Icon,
    href,
    target,
    children,
}: {
    icon: Icon;
    href: string;
    target?: string;
    children: ReactNode;
}) {
    const { url } = usePage();
    const current = routerLink({ href, target }) !== undefined && url.startsWith(href);

    return renderElement(
        'a',
        {
            href,
            target,
            rel: target ? 'noreferrer' : undefined,
            'aria-current': current ? 'page' : undefined,
            'data-current': current ? '' : undefined,
            className: cn(
                'relative my-px flex h-8 w-full min-w-0 items-center gap-3 rounded-(--ui-radius) px-3 text-start text-(--ui-muted-foreground)! no-underline! in-data-flux-sidebar-on-mobile:h-10',
                'in-data-flux-sidebar-collapsed-desktop:w-10 in-data-flux-sidebar-collapsed-desktop:justify-center',
                'hover:bg-(--ui-muted) hover:text-(--ui-foreground)!',
                'data-current:bg-(--ui-muted) data-current:text-(--ui-foreground)!',
            ),
            children: (
                <>
                    <Icon aria-hidden="true" className="size-4 shrink-0" />
                    <span className="flex-1 truncate font-medium in-data-flux-sidebar-collapsed-desktop:sr-only">
                        {children}
                    </span>
                </>
            ),
        },
        routerLink({ href, target }),
    );
}

function initials(name: string) {
    return name
        .split(/\s+/)
        .map((part) => part.charAt(0))
        .slice(0, 2)
        .join('')
        .toUpperCase();
}

type ProfileProps = { name: string } & Omit<ComponentProps<'button'>, 'children'>;

export function Profile({ name, className, ...props }: ProfileProps) {
    return (
        <button
            type="button"
            {...props}
            className={cn(
                'group flex h-auto! cursor-pointer items-center rounded-(--ui-radius) border-transparent! bg-transparent! p-1! hover:bg-(--ui-muted)! data-open:bg-(--ui-muted)! [[data-flux-dropdown]>&]:w-full',
                className,
            )}
        >
            <Avatar aria-hidden="true" className="rounded-(--ui-radius) text-(--ui-foreground)">
                <AvatarFallback>{initials(name)}</AvatarFallback>
            </Avatar>
            <span className="mx-2 truncate font-medium in-data-flux-sidebar-collapsed-desktop:sr-only">{name}</span>
            <span className="ms-auto flex size-8 shrink-0 items-center justify-center in-data-flux-sidebar-collapsed-desktop:hidden">
                <ChevronDownIcon aria-hidden="true" className="size-4 text-(--ui-muted-foreground)" />
            </span>
        </button>
    );
}

// Pure, so pages that never render the shell (the auth pages) tree-shake it and UI SDK's drawer and menu.
export const Sidebar = /* @__PURE__ */ Object.assign(SidebarRoot, {
    Header: SidebarHeader,
    Brand: SidebarBrand,
    Collapse: SidebarCollapse,
    Toggle: SidebarToggle,
    Nav: SidebarNav,
    Item: SidebarItem,
    Spacer: SidebarSpacer,
    Profile,
});

export function Header({ className, children }: { className?: string; children: ReactNode }) {
    return (
        <header
            data-flux-header=""
            className={cn('z-10 flex min-h-14 items-center px-6 [grid-area:header] lg:px-8', className)}
        >
            {children}
        </header>
    );
}

export function Main({ inset, className, children }: { inset?: boolean; className?: string; children: ReactNode }) {
    return (
        <div
            data-flux-main=""
            data-flux-main-inset={inset ? '' : undefined}
            className={cn(
                '[grid-area:main]',
                inset
                    ? 'min-h-0 min-w-0 bg-(--ui-background) p-6 lg:m-2 lg:overflow-y-auto lg:overscroll-contain lg:rounded-[calc(var(--ui-radius)*1.5)] lg:border lg:border-(--ui-border) lg:p-10'
                    : 'p-6 lg:p-8',
                className,
            )}
        >
            {children}
        </div>
    );
}

export function Spacer() {
    return <div className="flex-1" />;
}

const DropdownContext = /* @__PURE__ */ createContext<{ side: 'top' | 'bottom'; align: 'start' | 'end' }>({
    side: 'bottom',
    align: 'start',
});

function DropdownRoot({
    position = 'bottom',
    align = 'start',
    className,
    children,
}: {
    position?: 'top' | 'bottom';
    align?: 'start' | 'end';
    className?: string;
    children: ReactNode;
}) {
    return (
        <DropdownContext value={{ side: position, align }}>
            <Menu>
                <div data-flux-dropdown="" className={cn('inline-flex', className)}>
                    {children}
                </div>
            </Menu>
        </DropdownContext>
    );
}

function DropdownTrigger({ children }: { children: ReactElement }) {
    return <MenuTrigger render={children} />;
}

function DropdownMenu({ children }: { children: ReactNode }) {
    const { side, align } = useContext(DropdownContext);

    return (
        <MenuContent side={side} align={align} sideOffset={5} className="min-w-48">
            {children}
        </MenuContent>
    );
}

function DropdownItem({
    href,
    method = 'get',
    icon: Icon,
    children,
}: {
    href: string;
    method?: 'get' | 'post';
    icon?: Icon;
    children: ReactNode;
}) {
    return (
        <MenuItem value={href} onSelect={() => router.visit(href, { method })} className="gap-2">
            {Icon && <Icon aria-hidden="true" className="size-4 text-(--ui-muted-foreground)" />}
            {children}
        </MenuItem>
    );
}

export const Dropdown = /* @__PURE__ */ Object.assign(DropdownRoot, {
    Trigger: DropdownTrigger,
    Menu: DropdownMenu,
    Item: DropdownItem,
});
