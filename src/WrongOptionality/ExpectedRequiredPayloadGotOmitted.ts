declare const uuid: () => `${string}-${string}-${string}-${string}-${string}`;

declare const unit: {
  area?: number;
  damaged?: boolean;
  deleted?: boolean;
  dirty?: boolean;
  facility_id: string;
  height?: number;
  id: string;
  length?: number;
  rank?: number;
  rentable?: boolean;
  store_number: string;
  tier_id?: string;
  unit_amenity_ids?: string[];
  unit_group_id?: string;
  unit_type_id?: string;
  width?: number;
  status?: "occupied" | "vacant" | "reserved";
};

declare const publish: (
  msg:
    | [
        "DatashippingUpserted",
        {
          area?: number;
          damaged?: boolean;
          deleted?: boolean;
          dirty?: boolean;
          facility_id: string;
          height?: number;
          id: string;
          length?: number;
          rank?: number;
          rentable?: boolean;
          store_number: string;
          tier_id?: string;
          unit_amenity_ids?: string[];
          unit_group_id?: string;
          unit_type_id?: string;
          width?: number;
          status?: "occupied" | "vacant" | "reserved";
        },
        { id: string; changed_at: string } // the one edit: was `{ id: string; changed_at: string }?`
      ]
    | [
        "DatashippingDestroyed",
        { id: string; store_number?: string },
        { id: string; changed_at: string }?
      ]
) => void;

publish(["DatashippingUpserted", { ...unit, unit_type_id: uuid() }]);
