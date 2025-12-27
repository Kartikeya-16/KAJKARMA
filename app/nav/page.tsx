import { Navbar } from "@/components/navbar/navbar";
import { EvaluationBanner } from "@/components/banner/evaluation-banner";

export default function NavPage() {
    return (
        <div className="min-h-screen w-full bg-white">
            <Navbar />
            <EvaluationBanner />
            {/* The rest of the page is intentionally empty to show just the navbar */}
        </div>
    );
}
