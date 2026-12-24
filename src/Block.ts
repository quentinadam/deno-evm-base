export type Header = {
  hash: string;
  parentHash: string;
  number: number;
  timestamp: Date;
  baseFeePerGas?: bigint;
};

export type Block = Header & {
  transactions: string[];
};
