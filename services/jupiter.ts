const JUPITER_QUOTE_URL = "https://quote-api.jup.ag/v6/quote";
const SOL_MINT = "So11111111111111111111111111111111111111112";

export interface JupiterQuoteParams {
  inputMint: string;
  outputMint: string;
  amount: string;
  slippageBps?: number;
}

export interface JupiterQuoteResult {
  inputMint: string;
  outputMint: string;
  inAmount: string;
  outAmount: string;
  priceImpactPct: string;
  routePlan: unknown[];
}

export async function getJupiterQuote(
  params: JupiterQuoteParams,
): Promise<JupiterQuoteResult> {
  const searchParams = new URLSearchParams({
    inputMint: params.inputMint,
    outputMint: params.outputMint,
    amount: params.amount,
    slippageBps: String(params.slippageBps ?? 50),
  });

  const response = await fetch(`${JUPITER_QUOTE_URL}?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch Jupiter quote");
  }

  return response.json() as Promise<JupiterQuoteResult>;
}

export { SOL_MINT };
