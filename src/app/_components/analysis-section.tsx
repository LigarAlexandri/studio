"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  generateStockRecommendation,
  type GenerateStockRecommendationOutput,
} from "@/ai/flows/generate-stock-recommendation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { Loader2, TrendingUp, TrendingDown, Minus, BrainCircuit } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const sawSchema = z.object({
  peRatioWeight: z.number().min(0).max(100).default(25),
  debtToEquityWeight: z.number().min(0).max(100).default(25),
  dividendYieldWeight: z.number().min(0).max(100).default(25),
  marketGrowthWeight: z.number().min(0).max(100).default(25),
});

type SawFormValues = z.infer<typeof sawSchema>;

const criteria = [
  { name: "peRatioWeight", label: "P/E Ratio (Benefit)", description: "Lower is better, indicates undervaluation." },
  { name: "debtToEquityWeight", label: "Debt-to-Equity (Cost)", description: "Lower is better, indicates financial health." },
  { name: "dividendYieldWeight", label: "Dividend Yield (Benefit)", description: "Higher is better, indicates good returns." },
  { name: "marketGrowthWeight", label: "Market Growth (Benefit)", description: "Higher is better, indicates strong sector performance." },
] as const;


export function AnalysisSection() {
  const [recommendation, setRecommendation] =
    useState<GenerateStockRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<SawFormValues>({
    resolver: zodResolver(sawSchema),
    defaultValues: {
      peRatioWeight: 25,
      debtToEquityWeight: 25,
      dividendYieldWeight: 25,
      marketGrowthWeight: 25,
    },
  });

  async function onSubmit(values: SawFormValues) {
    setIsLoading(true);
    setRecommendation(null);

    const totalWeight = Object.values(values).reduce((sum, v) => sum + v, 0);

    const normalizedWeights = {
      pe: (values.peRatioWeight / totalWeight).toFixed(2),
      de: (values.debtToEquityWeight / totalWeight).toFixed(2),
      dy: (values.dividendYieldWeight / totalWeight).toFixed(2),
      mg: (values.marketGrowthWeight / totalWeight).toFixed(2),
    };

    // For demonstration, we use mock criteria values and calculate a simplified SAW score.
    const mockCriteriaValues = { pe: 0.8, de: 0.6, dy: 0.9, mg: 0.7 };
    const sawScore =
      parseFloat(normalizedWeights.pe) * mockCriteriaValues.pe -
      parseFloat(normalizedWeights.de) * mockCriteriaValues.de +
      parseFloat(normalizedWeights.dy) * mockCriteriaValues.dy +
      parseFloat(normalizedWeights.mg) * mockCriteriaValues.mg;

    const sawAlgorithmOutput = `Simplified SAW Score: ${sawScore.toFixed(3)}. Normalized Weights (P/E, D/E, Yield, Growth): ${Object.values(normalizedWeights).join(", ")}`;
    const stockData = `Selected Stock: AALI.JK. Current Price: 6,925 IDR. Market sentiment: Cautiously optimistic due to recent government export policies.`;
    
    try {
      const result = await generateStockRecommendation({
        stockData,
        sawAlgorithmOutput,
      });
      setRecommendation(result);
    } catch (error) {
      console.error("Error generating recommendation:", error);
      toast({
        title: "Error",
        description: "Failed to generate recommendation. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }
  
  const totalWeight = form.watch("peRatioWeight") + form.watch("debtToEquityWeight") + form.watch("dividendYieldWeight") + form.watch("marketGrowthWeight");


  const getRecommendationBadge = () => {
    if (!recommendation?.recommendation) return null;

    const rec = recommendation.recommendation.toLowerCase();
    if (rec.includes("buy")) {
      return (
        <Badge variant="default" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-1 px-4">
          <TrendingUp className="mr-2 h-5 w-5" /> Buy
        </Badge>
      );
    }
    if (rec.includes("sell")) {
      return (
        <Badge variant="destructive" className="text-lg py-1 px-4">
          <TrendingDown className="mr-2 h-5 w-5" /> Sell
        </Badge>
      );
    }
    if (rec.includes("hold")) {
      return (
        <Badge variant="secondary" className="text-lg py-1 px-4">
          <Minus className="mr-2 h-5 w-5" /> Hold
        </Badge>
      );
    }
    return <Badge className="text-lg">{recommendation.recommendation}</Badge>;
  };

  return (
    <section id="analysis" className="scroll-mt-20">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-headline">SAW Analysis & AI Recommendation</h2>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Fine-tune the Simple Additive Weighting (SAW) model and receive an instant, AI-driven investment recommendation.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BrainCircuit className="text-primary"/>SAW Algorithm Customization</CardTitle>
            <CardDescription>
              Adjust the weights for each financial criterion. Weights will be normalized.
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="space-y-8">
                {criteria.map((c) => (
                  <FormField
                    key={c.name}
                    control={form.control}
                    name={c.name}
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex justify-between items-center">
                          <FormLabel className="text-base font-semibold">{c.label}</FormLabel>
                          <span className="text-sm font-bold text-primary w-12 text-center">{field.value}%</span>
                        </div>
                        <FormControl>
                          <Slider
                            value={[field.value]}
                            onValueChange={(vals) => field.onChange(vals[0])}
                            max={100}
                            step={1}
                            aria-label={`Weight for ${c.label}`}
                          />
                        </FormControl>
                        <FormDescription>{c.description}</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-4">
                 {totalWeight !== 100 && (
                  <div className="text-sm text-amber-600 dark:text-amber-400">
                    Total weight is {totalWeight}%. It will be normalized for calculation.
                  </div>
                )}
                <Button type="submit" disabled={isLoading} size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    "Generate Recommendation"
                  )}
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>

        <Card className="sticky top-24 shadow-lg">
          <CardHeader>
            <CardTitle>AI-Powered Recommendation</CardTitle>
            <CardDescription>
              Based on your criteria, here is our suggestion.
            </CardDescription>
          </CardHeader>
          <CardContent className="min-h-[20rem] flex items-center justify-center">
            {isLoading ? (
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p>Analyzing market data...</p>
              </div>
            ) : recommendation ? (
              <div className="space-y-4 text-center">
                <div className="flex justify-center">{getRecommendationBadge()}</div>
                <div>
                    <h3 className="font-bold text-lg text-primary">Reasoning</h3>
                    <p className="text-muted-foreground mt-1">{recommendation.reasoning}</p>
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground space-y-2">
                <BrainCircuit className="h-12 w-12 mx-auto" />
                <p>Your recommendation will appear here.</p>
                <p className="text-sm">Adjust weights and click "Generate".</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
