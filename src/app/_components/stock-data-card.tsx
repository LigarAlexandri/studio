import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

type StockDataCardProps = {
  ticker: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
};

export const StockDataCard = ({
  ticker,
  name,
  price,
  change,
  changePercent,
}: StockDataCardProps) => {
  const isPositive = change > 0;
  const isNegative = change < 0;
  const isNeutral = change === 0;

  const priceColor = isPositive
    ? "text-green-600 dark:text-green-400"
    : isNegative
    ? "text-red-600 dark:text-red-400"
    : "text-muted-foreground";

  return (
    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>{ticker}</CardTitle>
                <CardDescription className="truncate w-48">{name}</CardDescription>
            </div>
            {isPositive && <ArrowUp className="h-6 w-6 text-green-500" />}
            {isNegative && <ArrowDown className="h-6 w-6 text-red-500" />}
            {isNeutral && <Minus className="h-6 w-6 text-muted-foreground" />}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">
          {price.toLocaleString("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
          })}
        </div>
        <div className={cn("text-lg font-semibold flex items-center gap-2 mt-1", priceColor)}>
          <span>{change.toLocaleString()}</span>
          <span>({changePercent.toFixed(2)}%)</span>
        </div>
      </CardContent>
    </Card>
  );
};
