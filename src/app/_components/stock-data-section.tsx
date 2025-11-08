import { StockDataCard } from "./stock-data-card";

const stocks = [
  {
    ticker: "AALI.JK",
    name: "Astra Agro Lestari Tbk",
    price: 6925,
    change: -75,
    changePercent: -1.07,
  },
  {
    ticker: "LSIP.JK",
    name: "PP London Sumatra Indonesia Tbk",
    price: 920,
    change: 5,
    changePercent: 0.55,
  },
  {
    ticker: "SIMP.JK",
    name: "Salim Ivomas Pratama Tbk",
    price: 408,
    change: 0,
    changePercent: 0,
  },
  {
    ticker: "SMAR.JK",
    name: "Sinar Mas Agro Resources",
    price: 4600,
    change: 20,
    changePercent: 0.44,
  },
];

export function StockDataSection() {
  return (
    <section id="market-data" className="scroll-mt-20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-headline">Live Market Data</h2>
        <p className="text-muted-foreground mt-2">Key Indonesian palm oil stocks at a glance.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stocks.map((stock) => (
          <StockDataCard key={stock.ticker} {...stock} />
        ))}
      </div>
    </section>
  );
}
