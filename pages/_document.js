import { Html, Head, Main, NextScript } from 'next/document';

// Runs before first paint so the saved theme is applied without a flash.
// Must stay in sync with the storage key and default in ThemeContext.js.
const themeInitScript = `(function () {
    try {
        var stored = localStorage.getItem('theme');
        var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
        var root = document.documentElement;
        root.setAttribute('data-theme', theme);
        root.classList.toggle('dark', theme === 'dark');
    } catch (e) {}
})();`;

export default function Document() {
    return (
        <Html lang="en">
            <Head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
                <meta name="theme-color" content="#111111" />
                <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
            </Head>
            <body className="font-sans">
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
