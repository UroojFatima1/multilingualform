'use client';

import { usePathname, useRouter } from 'next/navigation';

export default function LocaleSwitcher({ currentLocale })
{
    const router = useRouter();
    const pathname = usePathname();
    const locales = ['en', 'ur', 'ar'];

    function switchTo(locale)
    {
        const segments = pathname.split('/');
        segments[1] = locale;
        router.push(segments.join('/'));
    }

    return (
        <div className="flex gap-2 bg-gray-100 rounded-full p-1 shadow-inner">
            {locales.map((locale) => (
                <button
                    key={locale}
                    onClick={() => switchTo(locale)}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition ${locale === currentLocale
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                            : 'text-gray-600 hover:bg-gray-200'
                        }`}
                >
                    {locale.toUpperCase()}
                </button>
            ))}
        </div>
    );
}
