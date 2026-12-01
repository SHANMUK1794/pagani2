import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ModelDetailView } from "@/components/ModelDetailView";
import { MODELS_LINEUP } from "@/data/automotiveData";

export function generateStaticParams() {
    return MODELS_LINEUP.map((model) => ({ id: model.id }));
}

export default async function ModelDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const model = MODELS_LINEUP.find((m) => m.id === id);

    if (!model) {
        notFound();
    }

    const relatedModels = MODELS_LINEUP.filter((m) => m.id !== model.id).slice(0, 3);

    return (
        <main className="bg-pagani-black min-h-screen pt-20">
            <Navbar />
            <ModelDetailView model={model} relatedModels={relatedModels} />
            <Footer />
        </main>
    );
}
