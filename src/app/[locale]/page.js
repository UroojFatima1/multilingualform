import { getDictionary } from '@/lib/getDictionary';
import Form from './Form';

export default async function Page({ params })
{

    const { locale } = await params;
    const dict = await getDictionary(locale);

    return (
        <div className="flex justify-center items-center">
            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg mt-10 border border-gray-200">
                <h2 className="text-2xl font-bold text-center text-blue-700 mb-6">
                    {dict['form.heading']}
                </h2>
                <Form dict={dict} />
            </div>
        </div>
    );
}
