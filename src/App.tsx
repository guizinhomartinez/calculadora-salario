import "./App.css";
import HeroSection from "../components/hero-section";
import MainSection from "../components/main-section";
import { Heart } from "lucide-react";

function App() {
    return (
        <>
            <div className="max-w-dvw max-h-dvw">
                <div className="max-w-full m-2 flex justify-center items-center">
                    <HeroSection />
                </div>
                <MainSection />
                <div
                    className="bg-blue-200/50 min-h-48 p-4 flex flex-col justify-center items-center gap-11 rounded-t-lg"
                    id="footer"
                >
                    <p className="text-2xl font-semibold text-black/80">Feito por Kariano Weles e Ts</p>
                    <p className="flex flex-wrap gap-1 items-center justify-center font-semibold text-3xl text-center">
                        We{" "}
                        <Heart
                            size="36"
                            className="text-red-500"
                            fill="oklch(63.7% 0.237 25.331)"
                        />{" "}
                        Angela Vidal Modestia!
                    </p>
                </div>
            </div>
        </>
    );
}

export default App;
