import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {
    return (
        <>
            <Header />

            {children}


            <Footer />

        </>
    );
}

export default MainLayout;

