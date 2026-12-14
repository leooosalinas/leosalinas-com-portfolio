export function siteAsset(path) {
    const url = new URL(`../../${path}`, import.meta.url);
    return `${url.pathname}${url.search}`;
}
