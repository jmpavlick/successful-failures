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

const save = (unit: Unit): Unit => unit;

export const result: Unit = save({
  id: "1",
  facility_id: "f",
  area: 100,
});
