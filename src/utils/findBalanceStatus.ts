export const findBalanceStatus = (
  value: number,
): "gets" | "settledUp" | "owes" => {
  let label: "gets" | "settledUp" | "owes" = "owes";
  if (value > 0) label = "gets";
  else if (value === 0) label = "settledUp";
  return label;
};
