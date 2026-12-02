import { Button, Card, Heading, Separator, Text } from '@/components/ui';
import { ArrowUpRightIcon } from '@/components/ui/icons';
import { Head, usePage } from '@inertiajs/react';

import AppLayout from '@/layouts/AppLayout';

const resources = [
    {
        title: 'Documentation',
        description: 'Learn routing, models, validation, queues, and everything else Laravel Rust offers.',
        href: 'https://laravel.com/rust/docs',
    },
    {
        title: 'UI SDK components',
        description:
            'Build your interface with accessible menus, dialogs, selects, date pickers, and more from UI SDK.',
        href: 'https://ui-sdk.dev',
    },
    {
        title: 'Laravel Cloud',
        description: 'Deploy your application in seconds, with databases, queues, and scaling handled for you.',
        href: 'https://cloud.laravel.com',
    },
];

export default function Dashboard() {
    const { user } = usePage().props.auth;

    return (
        <AppLayout>
            <Head title="Dashboard" />

            <Heading size="xl" level={1}>
                Welcome back, {user!.name}
            </Heading>
            <Text className="mt-2 mb-6 text-base">You're logged in. Here are a few places to go next.</Text>

            <Separator variant="subtle" />

            <div className="mt-6 grid gap-4 md:grid-cols-3">
                {resources.map((resource) => (
                    <Card key={resource.title} className="flex flex-col">
                        <Heading>{resource.title}</Heading>
                        <Text className="mt-2 mb-4 grow">{resource.description}</Text>
                        <div>
                            <Button size="sm" href={resource.href} target="_blank" iconTrailing={ArrowUpRightIcon}>
                                Open
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </AppLayout>
    );
}
