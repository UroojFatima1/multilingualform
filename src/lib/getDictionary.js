export async function getDictionary(locale)
{
    return import(`../dictionaries/${locale}.json`).then((module) => module.default);
}
