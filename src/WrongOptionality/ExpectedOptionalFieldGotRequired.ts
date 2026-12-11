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

declare const unit: Unit;

const save = (draft: Draft): Draft => draft;

export const result: Draft = save(unit);
