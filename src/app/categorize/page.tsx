import { Header } from "@/components/header";
import { CategorizeForm } from "@/components/categorize-form";

export default function CategorizePage() {

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8">
            <section className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-2">
                    AI-Powered Hadith Categorizer
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                    Paste any hadith text below and our AI will suggest the most relevant category from your existing list, or propose a new one.
                </p>
            </section>
            
            <CategorizeForm />

        </div>
      </main>
    </div>
  );
}
