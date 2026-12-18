import type { Balance } from "../../../../types/Balance";

export const statusLabels = {
  owes: "owes",
  gets: "gets back",
  settledUp: "is settled up",
};
export const statusColors = {
  owes: "red",
  gets: "green",
  settledUp: "gray",
};

export interface BalancesListItemProps {
  balance: Balance;
  balancesStatus: "owes" | "gets" | "settledUp";
}
