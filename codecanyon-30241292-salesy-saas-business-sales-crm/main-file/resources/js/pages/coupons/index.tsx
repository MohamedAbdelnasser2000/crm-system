import { PageCrudWrapper } from '@/components/PageCrudWrapper';
import { couponsConfig } from '@/config/crud/coupons';
import { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';
import { toast } from '@/components/custom-toast';
import { useTranslation } from 'react-i18next';

export default function CouponsPage() {
    const { t } = useTranslation();
    const { flash } = usePage().props as any;
    const [config, setConfig] = useState(couponsConfig);

    // Customize the config with translations and hooks
    useEffect(() => {
        setConfig({
            ...couponsConfig,
            table: {
                ...couponsConfig.table,
                columns: couponsConfig.table.columns.map(col => ({
                    ...col,
                    label: t(col.label)
                }))
            },
            form: {
                ...couponsConfig.form,
                fields: couponsConfig.form.fields.map(field => ({
                    ...field,
                    label: t(field.label),
                    placeholder: field.placeholder ? t(field.placeholder) : undefined,
                    options: field.options ? field.options.map(opt => ({
                        ...opt,
                        label: t(opt.label)
                    })) : undefined
                }))
            },
            filters: couponsConfig.filters?.map(filter => ({
                ...filter,
                label: t(filter.label),
                options: filter.options ? filter.options.map(opt => ({
                    ...opt,
                    label: t(opt.label)
                })) : undefined
            }))
        });
    }, [t]);

    const breadcrumbs = [
        { title: t('Dashboard'), href: route('dashboard') },
        { title: t('Coupons') }
    ];

    return (
        <PageCrudWrapper
            config={config}
            url="/coupons"
            breadcrumbs={breadcrumbs}
        />
    );
}
