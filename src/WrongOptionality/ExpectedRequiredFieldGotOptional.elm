module WrongOptionality.ExpectedRequiredFieldGotOptional exposing (result)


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


draft : Draft
draft =
    { id = "1"
    , facility_id = "f"
    , store_number = Nothing
    , area = Just 100
    , height = Nothing
    , width = Nothing
    , rentable = Nothing
    , tier_id = Nothing
    }


save : Unit -> Unit
save unit =
    unit


result : Unit
result =
    save draft
