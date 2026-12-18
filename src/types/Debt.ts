import type { Friend } from "./Friend";

export type Debt = {
  debtor: Friend;
  creditor: Friend;
  amount: number;
};
