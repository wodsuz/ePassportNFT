const GWEI_PER_ETHER = 1e9;

/** What a visitor fills in, as typed. */
export const exampleCosts = {
  price: "0.05",
  gas: "150000",
  gasPrice: "10",
  marketplaceFee: "2.5",
  royalty: "5",
  rate: "",
};

export type CostFields = typeof exampleCosts;

/** Reads a number the way people type it, also with a decimal comma. */
export const readNumber = (text: string) => {
  const value = Number(text.trim().replace(",", "."));
  return text.trim() && Number.isFinite(value) && value >= 0 ? value : null;
};

/**
 * Adds up the cost of an NFT. "breakEven" is the lowest sale price that returns
 * the full cost after the fees of the sale. Nothing when a field is wrong.
 */
export const nftCost = (fields: CostFields) => {
  const price = readNumber(fields.price);
  const gas = readNumber(fields.gas);
  const gasPrice = readNumber(fields.gasPrice);
  const marketplaceFee = readNumber(fields.marketplaceFee);
  const royalty = readNumber(fields.royalty);
  if (
    price === null ||
    gas === null ||
    gasPrice === null ||
    marketplaceFee === null ||
    royalty === null ||
    marketplaceFee + royalty >= 100
  ) {
    return null;
  }

  const networkFee = (gas * gasPrice) / GWEI_PER_ETHER;
  const total = price + networkFee;
  const breakEven = total / (1 - (marketplaceFee + royalty) / 100);
  return { networkFee, total, breakEven, saleFees: breakEven - total };
};
