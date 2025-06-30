import Navbar from './Navbar';

const Layout = ({ children }) => {
    return (
        <>
            <Navbar />
            <main className="max-w-5xl mx-auto px-4 pt-24 sm:pt-28 pb-16 text-sm sm:text-base">
                {children}
            </main>
        </>
    );
};

export default Layout; 