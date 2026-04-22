var config = {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    theme: {
        extend: {
            colors: {
                'rust-red': '#9a3412',
                'rust-red-deep': '#7f1d1d',
                'industrial-slate': '#1e293b',
            },
            boxShadow: {
                glow: '0 24px 80px rgba(15, 23, 42, 0.18)',
            },
        },
    },
    plugins: [],
};
export default config;
