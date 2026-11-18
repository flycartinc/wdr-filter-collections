const animate = require('tailwindcss-animate')

module.exports = {
    content: ["./src/**/*.{js,jsx,ts,tsx}",], theme: {
        extend: {
            spacing: {
                10: "40px", 11: "44px",
                350: "350px",
                "65%": "65%",
                "70%": "70%",
                "80%": "80%",
                "31%": "31%",
                "20%": "20%",
                68: '17rem',
                "90%": '90%',
                "30%": "30%",
            }, colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                grayprimary: {
                    DEFAULT: "#6E6A75",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                /*text*/
                "dark": "#12131C", /* navbar active */ //12131C
                "dark-fade": " #50575e", /* de-active color fade */
                "black-light": "#3C434A", /* common text color */ //4D4E56
                // "light": "#4D4E56", /* text-gray light color */
                "light": "#535863", /* text-gray light color */
                "extra-light": "#9a9a8b", /* text-gray light color */
                "blue-secondary": "rgba(185,197,229,0.65)", /* text-gray light color */
                "blue-extra-light": "#ecf1ff", /* text-gray light color */
                "warning": "#f0ad4e", /* warning color */

                /* bg - border */
                "gray-light": "#E0E0E1", /* navbar border color */
                "gray-secondary": "#b3b3b3", /* react select border color */
                "extra-light-gray": "#F0F0F1", /* navbar border color */
                "gray-card": "#F7F7F7", /* navbar border color */
                "gray-dark": "#dcdcde", /* navbar tab bg color */
                "blue-primary": "#2444A9", /* button blue color */
                "sky-blue": "#5bc0de",/* light blue doc bg color */
                "red-primary": "#d9534f", /* bg delete */
                "extra-white": "#f6f7f7", /* bg delete */
                "green-primary": "#5cb85c", /* bg save and close button */
                "green-light": "#B6EDD1", /* bg save and close button */
                "orange-light": "#FEDAAB", /* warning border */
                "orange-dark": "#FB9105", /* warning icon color */
                "orange-extra-light": "#FFF6EB", /* warning bg */

                /* ---- rule-editor design tokens (design_handoff_rule_editor) ---- */
                surface: "#ffffff",        /* cards, inputs, header bar */
                canvas: "#f6f7f8",         /* page background, preview panel */
                subtle: "#f3f4f6",         /* chips, segmented track, icon tiles */
                "empty-fill": "#fbfbfc",   /* dashed empty state */
                "border-soft": "#e3e5e8",  /* card + panel borders */
                "border-strong": "#d5d7db",/* input borders, secondary button */
                "border-dashed": "#c9ccd1",/* add-rows, empty states */
                divider: "#eceef0",        /* in-card hairlines */
                /* `fg` = foreground text scale; named so it cannot collide with
                   the fontSize roles below (text-help, text-label, text-title...) */
                fg: {
                    DEFAULT: "#1d2327", /* titles, input values */
                    soft: "#3c434a",    /* inline sentence text */
                    muted: "#646970",   /* ghost button, affix glyph */
                    help: "#6b7280",    /* help lines, chip labels */
                    faint: "#8b9096",   /* eyebrows, captions, chevrons */
                },
                placeholder: "#9aa0a6",
                ink: {DEFAULT: "#111418", hover: "#000000"},
                link: {DEFAULT: "#2271b1", hover: "#135e96"},
                danger: "#b32d2e",
                /* green family — the licence card's green, named. Progress that finishes,
                   "Active" states, the import/export run. `solid` is the only saturated
                   one: filled bars, dots and buttons, and it passes AA with white text. */
                success: {
                    fill: "#eef7f0",   /* tile, banner background */
                    border: "#cbe5d3",
                    DEFAULT: "#20603a",/* text and icons on a light fill */
                    solid: "#1f7a45",  /* filled progress bar, status dot, primary button */
                },
                /* blue family — informational notices and the neutral "scheduled" states.
                   Distinct from `link`, which colours things you click. */
                info: {
                    fill: "#eff6ff",   /* notice background, icon tile */
                    border: "#bfdbfe",
                    DEFAULT: "#1e40af",/* notice body text, badge label */
                    solid: "#3b82f6",  /* notice icon, badge dot */
                },
                /* amber family — Advanced notice, warning captions, debug pill */
                caution: {
                    fill: "#fffaf0",   /* notice background */
                    tile: "#fdf1d3",   /* icon tile, pill fill */
                    border: "#f2dfa8",
                    DEFAULT: "#7a5c12",/* notice body text */
                    strong: "#a8790f", /* notice title, captions */
                    dot: "#d99b0e",
                },
                /* violet family — the Pro upsell. Deliberately the only violet in the
                   UI, so a locked feature reads as "paid", never as a warning. Same
                   fill/border/text construction as info and success above. */
                pro: {
                    fill: "#f5f3ff",   /* badge background */
                    border: "#ddd6fe",
                    DEFAULT: "#5b21b6",/* badge label — far above AA on `fill` */
                    solid: "#6d28d9",  /* crown glyph, and any future filled use */
                },
            }, width: (theme) => ({
                ...theme("spacing"),
                50: "200px",
                "90%": "90%",
            }), height: (theme) => ({
                ...theme("spacing"),
                "75vh": "75vh",
                80: "360px",
            }),

            minHeight: (theme) => ({
                ...theme("spacing"),
            }), boxShadow: {
                box: "rgba(0, 0, 0, 0.15) 0px 2px 8px",
                card: "rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px",
                /* the only two shadows the redesign allows, plus the focus ring */
                frame: "0 1px 2px rgba(16, 20, 24, .04)",
                segment: "0 1px 2px rgba(16, 20, 24, .08)",
                focus: "0 0 0 3px rgba(17, 20, 24, .08)",
            }, borderRadius: {
                pill: "5px",     /* type pill */
                chip: "6px",     /* token chip, swatch */
                row: "7px",      /* in-row buttons */
                control: "8px",  /* inputs, buttons, segmented item */
                section: "10px", /* cards, empty state */
                frame: "14px",   /* app frame */
            }, fontSize: {
                /* roles the design names that Tailwind has no step for */
                help: ["12px", {lineHeight: "1.45"}],
                eyebrow: ["12px", {lineHeight: "1", letterSpacing: ".06em"}],
                meta: ["13px", {lineHeight: "1.45"}],
                label: ["13px", {lineHeight: "1.3"}],
                summary: ["15px", {lineHeight: "1.6"}],
                title: ["17px", {lineHeight: "1.2"}],
            }, fontsize: {
                // md: ['1rem', {lineHeight: '1.5rem'}],
                "extra-small": ["12px", {lineHeight: "1.2rem"}],
                md: ["1rem", {lineHeight: "1.5rem"}],
            },
            fontFamily: {
                /* wp-admin's own stack — no remote font request. */
                sans: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Oxygen-Sans", "Ubuntu", "Cantarell", "Helvetica Neue", "sans-serif"],
                /* hex values and {{tokens}} only — system mono, nothing to download */
                mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
            },
            keyframes: {
                "accordion-down": {
                    from: {height: "0"},
                    to: {height: "var(--radix-accordion-content-height)"},
                },
                "accordion-up": {
                    from: {height: "var(--radix-accordion-content-height)"},
                    to: {height: "0"},
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
            },
        },
    }, prefix: "wdr-rbbt-", plugins: [animate],
}