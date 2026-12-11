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

declare const unit: Unit;

const move = (unit: Unit, tier_id: string): Unit => ({ ...unit, tier_id });

export const result: Unit = move(unit);
