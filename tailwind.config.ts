import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-space-grotesk)', 'sans-serif'],
                mono: ['var(--font-fira-code)', 'monospace'],
            },
            colors: {
                spotfinder: {
                    bg: "#0d1514",
                    card: "#151d1d",
                    border: "#2e3636",
                    cyan: "#01f2f2",
                    text: "#dbe4e3",
                    muted: "#8b9d9c",
                },
            },
        },
    },
    plugins: [],
};
export default config;