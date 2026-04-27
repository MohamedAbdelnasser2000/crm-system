import { PageCrudWrapper } from '@/components/PageCrudWrapper';
import { customPagesConfig } from '@/config/crud/customPages';
import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { Badge } from '@/components/ui/badge';
import { RichTextField } from '@/components/ui/rich-text-field';

export default function CustomPagesIndex() {
    const { t } = useTranslation();
    const [config, setConfig] = useState(customPagesConfig);

    useEffect(() => {
        setConfig({
            ...customPagesConfig,
            table: {
                ...customPagesConfig.table,
                columns: [
                    ...customPagesConfig.table.columns.slice(0, 2),
                    {
                        key: 'is_active',
                        label: t('Status'),
                        render: (value: boolean) => (
                            <div className="flex items-center space-x-1">
                                {value ? (
                                    <Badge className="capitalize bg-green-100 text-green-800">{t('Active')}</Badge>
                                ) : (
                                    <Badge className="capitalize bg-red-100 text-red-800">{t('Inactive')}</Badge>
                                )}
                            </div>
                        )
                    }
                ]
            },
            form: {
                ...customPagesConfig.form,
                fields: [
                    customPagesConfig.form.fields[0],
                    {
                        name: 'content',
                        label: t('Content'),
                        type: 'custom',
                        required: true,
                        colSpan: 12,
                        render: (field, formData, onChange) => {
                            return (
                                <div className="space-y-2">
                                    <RichTextField
                                        key={formData.id || 'create'}
                                        value={formData.content || ''}
                                        onChange={(content) => onChange('content', content)}
                                        placeholder={t('Page content...')}
                                        className="min-h-[200px]"
                                    />
                                </div>
                            );
                        }
                    },
                    customPagesConfig.form.fields[1],
                    customPagesConfig.form.fields[2],
                    customPagesConfig.form.fields[3]
                ]
            }
        });
    }, [t]);

    const breadcrumbs = [
        { title: t('Dashboard'), href: route('dashboard') },
        { title: t('Landing Page'),href:route('landing-page') },
        { title: t('Custom Pages') }
    ];

    return (
        <PageCrudWrapper
            config={config}
            title={t('Custom Pages')}
            url="/landing-page/custom-pages"
            breadcrumbs={breadcrumbs}
        />
    );
}
