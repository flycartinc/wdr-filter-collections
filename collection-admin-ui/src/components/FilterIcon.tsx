import React from "react";

/**
 * The icon on a filter row (copied from admin-ui create_rule/filters/FilterIcon.tsx).
 *
 * The plugin's icon font has no category / attribute / tag / SKU / brand glyph,
 * and the font itself is not to be regenerated, so those five are drawn here as
 * inline SVGs — new icons, nothing existing touched. The types the font already
 * covers keep using it, so they stay identical to the rest of the UI.
 *
 * 16px, `currentColor`, 1.5 stroke — the weight the font renders at this size.
 */

const svg = (paths: React.ReactNode) => (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor"
         strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {paths}
    </svg>
);

const CATEGORY = svg(
    <>
        <path d="M2.5 5.5A1.5 1.5 0 0 1 4 4h3l1.5 2H16a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 16 16H4a1.5 1.5 0 0 1-1.5-1.5v-9Z"/>
    </>
);

const ATTRIBUTES = svg(
    <>
        <path d="M3 6h9M15 6h2M3 14h2M8 14h9"/>
        <circle cx="13.5" cy="6" r="1.75"/>
        <circle cx="6.5" cy="14" r="1.75"/>
    </>
);

const TAGS = svg(
    <>
        <path d="M3 4.5h5.2c.4 0 .78.16 1.06.44l6 6a1.5 1.5 0 0 1 0 2.12l-3.2 3.2a1.5 1.5 0 0 1-2.12 0l-6-6A1.5 1.5 0 0 1 3.5 9.2V5a.5.5 0 0 1 .5-.5Z"/>
        <circle cx="6.75" cy="7.75" r="1"/>
    </>
);

const SKU = svg(
    <>
        <path d="M3 4.5v11M6 4.5v11M9.5 4.5v11M13 4.5v11M17 4.5v11"/>
    </>
);

const BRANDS = svg(
    <>
        <path d="M10 2.5l2.2 4.6 5 .72-3.6 3.5.85 4.98L10 13.95l-4.45 2.35.85-4.98-3.6-3.5 5-.72L10 2.5Z"/>
    </>
);

/** Types the icon font already covers, so they stay on it. */
const FONT_ICONS: Record<string, string> = {
    all_products: "cart",
    products: "product",
    product_on_sale: "spark",
};

const SVG_ICONS: Record<string, React.ReactNode> = {
    product_category: CATEGORY,
    product_attributes: ATTRIBUTES,
    product_tags: TAGS,
    product_sku: SKU,
};

/**
 * Brand filters are registered per *taxonomy*, so their key is whatever the
 * brands plugin calls itself (`product_brand`, `pwb-brand`, `yith_product_brand`).
 * Anything else custom is a taxonomy too, so it gets the category icon rather
 * than falling back to a funnel.
 */
const customTaxonomyIcon = (type: string): React.ReactNode =>
    /brand/i.test(type) ? BRANDS : CATEGORY;

const FilterIcon = ({type}: { type: string }) => {
    if (FONT_ICONS[type]) {
        return <i className={`wdr wdrf-${FONT_ICONS[type]} wdr-rbbt-text-base wdr-rbbt-font-medium wdr-rbbt-text-fg-muted`} aria-hidden/>;
    }
    return (
        <span className="wdr-rbbt-inline-flex wdr-rbbt-text-fg-muted">
            {SVG_ICONS[type] ?? customTaxonomyIcon(type)}
        </span>
    );
};

export default FilterIcon;
