import "./App.css";
import HeroSection from "../components/hero-section";
import MainSection from "../components/main-section";

function App() {
    return (
        <>
            <div className="max-w-dvw max-h-dvw">
                <div className="max-w-full m-2 flex justify-center items-center">
                    <HeroSection />
                </div>
                <MainSection />
                <div className="bg-blue-200/50 min-h-48 p-4 flex justify-center items-center" id="footer">
                  Feito por Kariano Weles e Ts
                </div>
            </div>
        </>
    );
}

export default App;
