import React, { useState } from "react";
import styles from "./CostCalculator.module.scss";

import {
  exampleCosts,
  nftCost,
  readNumber,
  type CostFields,
} from "../../lib/nftCost";
import { useText } from "../../lib/useText";

const inputs = [
  {
    name: "price",
    label: "Price of the NFT (ETH)",
    hint: "The mint price or the price on the marketplace.",
  },
  {
    name: "gas",
    label: "Gas units",
    hint: "Your wallet shows this as the gas limit.",
  },
  {
    name: "gasPrice",
    label: "Gas price (gwei)",
    hint: "Changes all the time. Your wallet shows the price of now.",
  },
  {
    name: "marketplaceFee",
    label: "Marketplace fee when you sell (%)",
    hint: "Look it up on the marketplace you use.",
  },
  {
    name: "royalty",
    label: "Royalty when you sell (%)",
    hint: "Set by the collection. Use 0 if there is none.",
  },
  {
    name: "rate",
    label: "Value of 1 ETH in your currency (optional)",
    hint: "Fill this in to see the amounts in your own money.",
  },
] as const;

/** Everything is worked out in the browser. Nothing is sent or saved. */
const CostCalculator = () => {
  const { language, t } = useText();
  const [fields, setFields] = useState<CostFields>(exampleCosts);
  const cost = nftCost(fields);
  const rate = readNumber(fields.rate);

  const amount = (ether: number) => {
    const inEther = `${ether.toLocaleString(language, {
      maximumFractionDigits: 6,
    })} ETH`;
    if (!rate) return inEther;
    const inMoney = (ether * rate).toLocaleString(language, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${inEther} (${inMoney})`;
  };

  return (
    <>
      <div className={styles.fields}>
        {inputs.map(({ name, label, hint }) => (
          <div key={name}>
            <label htmlFor={name}>{t(label)}</label>
            <input
              id={name}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={fields[name]}
              aria-describedby={`${name}-hint`}
              onChange={(e) => setFields({ ...fields, [name]: e.target.value })}
            />
            <small id={`${name}-hint`}>{t(hint)}</small>
          </div>
        ))}
      </div>
      <div className={styles.result} role="status">
        {cost ? (
          <dl>
            <dt>{t("Network fee")}</dt>
            <dd>{amount(cost.networkFee)}</dd>
            <dt>{t("You pay in total")}</dt>
            <dd>{amount(cost.total)}</dd>
            <dt>{t("Fees when you sell at the lowest price")}</dt>
            <dd>{amount(cost.saleFees)}</dd>
            <dt>{t("Lowest sale price without a loss")}</dt>
            <dd>{amount(cost.breakEven)}</dd>
          </dl>
        ) : (
          t(
            "Fill in every field with a number of 0 or more. The two fees together must stay below 100%."
          )
        )}
      </div>
    </>
  );
};

export default CostCalculator;
