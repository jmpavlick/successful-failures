module WrongOptionality.ExpectedRequiredFieldGotOmitted exposing (result)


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


save : Unit -> Unit
save unit =
    unit


result : Unit
result =
    save
        { id = "1"
        , facility_id = "f"
        , area = Just 100
        , height = Nothing
        , width = Nothing
        , rentable = Nothing
        , tier_id = Nothing
        }
