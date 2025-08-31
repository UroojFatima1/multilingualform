'use client';

import { useState, useEffect } from 'react';

export default function Form({ dict })
{
    const [fileName, setFileName] = useState(dict['form.noFile']);
    const [error, setError] = useState('');
    const [toast, setToast] = useState(null);

    // Auto-hide toast after 3 seconds
    useEffect(() =>
    {
        if (toast)
        {
            const timer = setTimeout(() => setToast(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    async function handleSubmit(e)
    {
        e.preventDefault();
        setError('');
        setToast(null);

        const fileInput = e.target.file;
        const file = fileInput?.files?.[0];

        if (!file)
        {
            setError(dict['form.noFile']);
            return;
        }

        // Check file size before sending (5MB)
        if (file.size > 5 * 1024 * 1024)
        {
            setError('❌ File too large! (Max 5MB)');
            return;
        }

        const formData = new FormData(e.target);

        try
        {
            const res = await fetch('/api/upload/local', {
                method: 'POST',
                body: formData,
            });

            const data = await res.json();
            console.log('Upload response:', data); // ✅ debug log

            if (res.ok)
            {
                const uploadedName = data?.fileName || '';
                let message = dict['form.success'];

                // Replace placeholder if exists
                if (uploadedName && message.includes('{fileName}'))
                {
                    message = message.replace('{fileName}', uploadedName);
                } else if (!uploadedName)
                {
                    // fallback
                    message = dict['form.success'].replace(': {fileName}', '');
                }

                setToast({ type: 'success', message: `✅ ${message}` });
            } else
            {
                setToast({
                    type: 'error',
                    message: `❌ ${data.error || dict['form.error']}`,
                });
            }
        } catch
        {
            setToast({ type: 'error', message: `❌ ${dict['form.error']}` });
        }
    }

    return (
        <div className="relative">
            {/* Toast */}
            {toast && (
                <div
                    className={`fixed top-4 right-4 px-4 py-2 rounded shadow-lg transition-opacity duration-500 ${toast.type === 'success'
                            ? 'bg-green-500 text-white'
                            : 'bg-red-500 text-white'
                        }`}
                >
                    {toast.message}
                </div>
            )}

            <form
                onSubmit={handleSubmit}
                encType="multipart/form-data"
                className="space-y-5"
            >
                {/* Name */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        {dict['form.name']}
                    </label>
                    <input
                        type="text"
                        name="name"
                        required
                        className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Email */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        {dict['form.email']}
                    </label>
                    <input
                        type="email"
                        name="email"
                        required
                        className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Password */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        {dict['form.password']}
                    </label>
                    <input
                        type="password"
                        name="password"
                        required
                        className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="block text-sm font-medium mb-1">
                        {dict['form.confirm']}
                    </label>
                    <input
                        type="password"
                        name="confirm"
                        required
                        className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* File Upload */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        {dict['form.file']}
                    </label>
                    <div className="flex items-center gap-3">
                        <label
                            htmlFor="file-upload"
                            className="cursor-pointer px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:opacity-90"
                        >
                            {dict['form.choose']}
                        </label>
                        <span className="text-gray-600 text-sm">{fileName}</span>
                    </div>
                    <input
                        id="file-upload"
                        type="file"
                        name="file"
                        className="hidden"
                        onChange={(e) =>
                            setFileName(
                                e.target.files.length > 0
                                    ? e.target.files[0].name
                                    : dict['form.noFile']
                            )
                        }
                    />

                    {/* Inline Error */}
                    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                </div>

                <button
                    type="submit"
                    className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:opacity-90 transition"
                >
                    {dict['form.submit']}
                </button>
            </form>
        </div>
    );
}
