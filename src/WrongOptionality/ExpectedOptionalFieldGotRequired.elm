module WrongOptionality.ExpectedOptionalFieldGotRequired exposing (result)


type alias Unit =
    { id : String
    , facility_id : String
    , store_number : String
    , area : Maybe Float
    , height : Maybe Float
    , width : Maybe Float
    , rentable : Maybe Bool
    , tier_id : Maybe String
    }


type alias Draft =
    { id : String
    , facility_id : String
    , store_number : Maybe String
    , area : Maybe Float
    , height : Maybe Float
    , width : Maybe Float
    , rentable : Maybe Bool
    , tier_id : Maybe String
    }


unit : Unit
unit =
    { id = "1"
    , facility_id = "f"
    , store_number = "s"
    , area = Just 100
    , height = Nothing
    , width = Nothing
    , rentable = Nothing
    , tier_id = Nothing
    }


save : Draft -> Draft
save draft =
    draft


result : Draft
result =
    save unit
