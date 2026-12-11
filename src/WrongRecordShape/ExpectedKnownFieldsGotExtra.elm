module WrongRecordShape.ExpectedKnownFieldsGotExtra exposing (result)


type alias Record =
    { id : Int
    , name : String
    , email : String
    , age : Int
    , active : Bool
    , score : Float
    , city : String
    , country : String
    , role : String
    , notes : String
    }


save : Record -> Record
save record =
    record


result : Record
result =
    save
        { id = 1
        , name = "a"
        , email = "a@example.com"
        , age = 30
        , active = True
        , score = 1.5
        , city = "x"
        , country = "y"
        , role = "admin"
        , notes = ""
        , nickname = "b"
        }
