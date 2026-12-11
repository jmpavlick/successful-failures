type Unit = {
  id: string;
  facility_id: string;
  store_number: string;
  area?: number;
  height?: number;
  width?: number;
  rentable?: boolean;
  tier_id?: string;
};

type Draft = {
  id: string;
  facility_id: string;
  store_number?: string;
  area?: number;
  height?: number;
  width?: number;
  rentable?: boolean;
  tier_id?: string;
};

declare const draft: Draft;

const save = (unit: Unit): Unit => unit;

export const result: Unit = save(draft);
