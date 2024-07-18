import animate from 'tailwindcss-animate'

module.exports = {
    content: ["./src/**/*.{js,jsx,ts,tsx}",],
    theme: {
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
                box: "rgba(0, 0, 0, 0.15) 0px 2px 8px;",
                card: "box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 5px 0px, rgba(0, 0, 0, 0.1) 0px 0px 1px 0px;"
            }, fontsize: {
                // md: ['1rem', {lineHeight: '1.5rem'}],
                "extra-small": ["12px", {lineHeight: "1.2rem"}],
                md: ["1rem", {lineHeight: "1.5rem"}],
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