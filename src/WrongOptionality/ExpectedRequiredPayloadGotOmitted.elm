module WrongOptionality.ExpectedRequiredPayloadGotOmitted exposing (result)


type Status
    = Occupied
    | Vacant
    | Reserved


type alias Unit =
    { area : Maybe Float
    , damaged : Maybe Bool
    , deleted : Maybe Bool
    , dirty : Maybe Bool
    , facility_id : String
    , height : Maybe Float
    , id : String
    , length : Maybe Float
    , rank : Maybe Float
    , rentable : Maybe Bool
    , store_number : String
    , tier_id : Maybe String
    , unit_amenity_ids : Maybe (List String)
    , unit_group_id : Maybe String
    , unit_type_id : Maybe String
    , width : Maybe Float
    , status : Maybe Status
    }


type alias Change =
    { id : String
    , changed_at : String
    }


type Msg
    = DatashippingUpserted Unit Change
    | DatashippingDestroyed { id : String, store_number : Maybe String } (Maybe Change)


uuid : String
uuid =
    "00000000-0000-0000-0000-000000000000"


unit : Unit
unit =
    { area = Nothing
    , damaged = Nothing
    , deleted = Nothing
    , dirty = Nothing
    , facility_id = "f"
    , height = Nothing
    , id = "1"
    , length = Nothing
    , rank = Nothing
    , rentable = Nothing
    , store_number = "s"
    , tier_id = Nothing
    , unit_amenity_ids = Nothing
    , unit_group_id = Nothing
    , unit_type_id = Nothing
    , width = Nothing
    , status = Nothing
    }


publish : Msg -> ()
publish _ =
    ()


result : ()
result =
    publish (DatashippingUpserted { unit | unit_type_id = Just uuid })
