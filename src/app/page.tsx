import { AnalysisSection } from './_components/analysis-section';
import Header from './_components/header';
import HistoricalChart from './_components/historical-chart';
import { StockDataSection } from './_components/stock-data-section';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background font-body text-foreground">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8 space-y-8">
        <div className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold font-headline text-primary">
            Empowering Your Palm Oil Stock Decisions
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Leverage real-time data and our powerful SAW algorithm to gain a competitive edge in the Indonesian palm oil market.
          </p>
        </div>
        <StockDataSection />
        <Separator className="my-8" />
        <AnalysisSection />
        <Separator className="my-8" />
        <HistoricalChart />
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        © {new Date().getFullYear()} SawitSakti. All rights reserved.
      </footer>
    </div>
  );
}
