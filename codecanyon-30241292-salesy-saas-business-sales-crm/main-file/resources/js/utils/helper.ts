import { usePage } from "@inertiajs/react";
import { t } from "i18next";

const getGlobalSettings = () => {
    return (usePage().props as any).globalSettings;
};

const getDisplayUrl = (path: string): string => {

    if (!path) return path;

    // If it's already a full URL, return as is
    if (path.startsWith('http')) return path;

    // Get the base path from current URL
    const basePath = window.appSettings.baseUrl;

    // If it's just a filename or other relative path
    const fullPath = `${basePath}/${path}`;
    return fullPath.replace(/([^:]\/)\/+/g, '$1');
};

const isRegistrationEnabled = () => {
    const globalSettings = getGlobalSettings();
    return globalSettings.registrationEnabled;
}

const getTermsAndConditionsUrl = () => {
    const globalSettings = getGlobalSettings();
    return globalSettings?.termsConditionsPage;
}

const getFooterText = () => {
    const globalSettings = getGlobalSettings();
    return globalSettings?.footerText;
}

const isDisabledEditRole = (role: string) => {
    const roles = ['sales-manager'];
    return roles.includes(role);
}

const formatRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return t('Just now');
    if (diffInMinutes < 60) return t('{{count}} {{unit}} ago', { count: diffInMinutes, unit: diffInMinutes === 1 ? t('minute') : t('minutes') });

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return t('{{count}} {{unit}} ago', { count: diffInHours, unit: diffInHours === 1 ? t('hour') : t('hours') });

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return t('{{count}} {{unit}} ago', { count: diffInDays, unit: diffInDays === 1 ? t('day') : t('days') });

    return date.toISOString().split('T')[0];
};

export { getDisplayUrl, isRegistrationEnabled, getTermsAndConditionsUrl, getFooterText, isDisabledEditRole, formatRelativeTime };
