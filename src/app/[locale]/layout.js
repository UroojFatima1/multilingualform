import { getDictionary } from '@/lib/getDictionary';
import { notFound } from 'next/navigation';
import LocaleSwitcher from '@/components/LocaleSwitcher';

export default async function LocaleLayout({ children, params })
{
    const { locale } = await params;

    let dict;
    try
    {
        dict = await getDictionary(locale);
    } catch
    {
        notFound();
    }

    const dir = (locale === 'ur' || locale === 'ar') ? 'rtl' : 'ltr';

    return (
        <div dir={dir} className="min-h-screen bg-gradient-to-r from-indigo-100 via-blue-50 to-purple-100">
            <header className="bg-white shadow-md">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 py-4">
                    <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent drop-shadow-sm">
                        {dict.title}
                    </h1>
                    <div className="mt-3 md:mt-0">
                        <LocaleSwitcher currentLocale={locale} />
                    </div>
                </div>
            </header>
            <main className="max-w-4xl mx-auto p-6">{children}</main>
        </div>
    );
}
