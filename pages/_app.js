import Head from 'next/head';
import { ThemeProvider } from '../components/ThemeContext';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
    return (
        <ThemeProvider>
            <Head>
                {/* Viewport belongs here rather than _document.js (Next.js recommendation) */}
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </Head>
            <Component {...pageProps} />
        </ThemeProvider>
    );
}

export default MyApp;
