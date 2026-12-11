# Successful failures

## WrongRank

### ExpectedListGotScalar

| Elm 0.19.3 | Elm 0.19.4 |
| --- | --- |
| <pre>-- TYPE MISMATCH ----------------------- src/WrongRank/ExpectedListGotScalar.elm<br><br>The 1st argument to `run` is not what I expect:<br><br>25&#124;     run<br>26&#124;&gt;        (\() -&gt;<br>27&#124;&gt;            { id = 1<br>28&#124;&gt;            , name = "a"<br>29&#124;&gt;            , email = "a@example.com"<br>30&#124;&gt;            , age = 30<br>31&#124;&gt;            , active = True<br>32&#124;&gt;            , score = 1.5<br>33&#124;&gt;            , city = "x"<br>34&#124;&gt;            , country = "y"<br>35&#124;&gt;            , role = "admin"<br>36&#124;&gt;            , notes = ""<br>37&#124;&gt;            }<br><br>This argument is an anonymous function of type:<br><br>    ()<br>    -&gt; { id : number<br>       , age : number1<br>       , city : String<br>       , name : String<br>       , role : String<br>       , email : String<br>       , notes : String<br>       , score : Float<br>       , active : Bool<br>       , country : String<br>       }<br><br>But `run` needs the 1st argument to be:<br><br>    () -&gt; List Record</pre> | <pre>-- TYPE MISMATCH ----------------------- src/WrongRank/ExpectedListGotScalar.elm<br><br>The 1st argument to `run` is not what I expect:<br><br>25&#124;     run<br>26&#124;&gt;        (\() -&gt;<br>27&#124;&gt;            { id = 1<br>28&#124;&gt;            , name = "a"<br>29&#124;&gt;            , email = "a@example.com"<br>30&#124;&gt;            , age = 30<br>31&#124;&gt;            , active = True<br>32&#124;&gt;            , score = 1.5<br>33&#124;&gt;            , city = "x"<br>34&#124;&gt;            , country = "y"<br>35&#124;&gt;            , role = "admin"<br>36&#124;&gt;            , notes = ""<br>37&#124;&gt;            }<br><br>This argument is an anonymous function of type:<br><br>    ()<br>    -&gt; { id : number<br>       , name : String<br>       , email : String<br>       , age : number1<br>       , active : Bool<br>       , score : Float<br>       , city : String<br>       , country : String<br>       , role : String<br>       , notes : String<br>       }<br><br>But `run` needs the 1st argument to be:<br><br>    () -&gt; List Record</pre> |

**TypeScript**

```
src/WrongRank/ExpectedListGotScalar.ts(16,44): error TS2740: Type '{ id: number; name: string; email: string; age:
number; active: boolean; score: number; city: string; country: string; role: string; notes: string; }' is missing the
following properties from type 'Record_[]': length, pop, push, concat, and 35 more.
```

### ExpectedOneDimensionalGotTwoDimensional

| Elm 0.19.3 | Elm 0.19.4 |
| --- | --- |
| <pre>-- TYPE MISMATCH ----- src/WrongRank/ExpectedOneDimensionalGotTwoDimensional.elm<br><br>The 1st argument to `run` is not what I expect:<br><br>25&#124;     run<br>26&#124;&gt;        (\() -&gt;<br>27&#124;&gt;            [ [ { id = 1<br>28&#124;&gt;            , name = "a"<br>29&#124;&gt;            , email = "a@example.com"<br>30&#124;&gt;            , age = 30<br>31&#124;&gt;            , active = True<br>32&#124;&gt;            , score = 1.5<br>33&#124;&gt;            , city = "x"<br>34&#124;&gt;            , country = "y"<br>35&#124;&gt;            , role = "admin"<br>36&#124;&gt;            , notes = ""<br>37&#124;&gt;            } ] ]<br><br>This argument is an anonymous function of type:<br><br>    ()<br>    -&gt; List<br>           (<br>           List<br>               { id : number<br>               , age : number1<br>               , city : String<br>               , name : String<br>               , role : String<br>               , email : String<br>               , notes : String<br>               , score : Float<br>               , active : Bool<br>               , country : String<br>               }<br>           )<br><br>But `run` needs the 1st argument to be:<br><br>    () -&gt; List Record</pre> | <pre>-- TYPE MISMATCH ----- src/WrongRank/ExpectedOneDimensionalGotTwoDimensional.elm<br><br>The 1st argument to `run` is not what I expect:<br><br>25&#124;     run<br>26&#124;&gt;        (\() -&gt;<br>27&#124;&gt;            [ [ { id = 1<br>28&#124;&gt;            , name = "a"<br>29&#124;&gt;            , email = "a@example.com"<br>30&#124;&gt;            , age = 30<br>31&#124;&gt;            , active = True<br>32&#124;&gt;            , score = 1.5<br>33&#124;&gt;            , city = "x"<br>34&#124;&gt;            , country = "y"<br>35&#124;&gt;            , role = "admin"<br>36&#124;&gt;            , notes = ""<br>37&#124;&gt;            } ] ]<br><br>This argument is an anonymous function of type:<br><br>    ()<br>    -&gt; List<br>           (<br>           List<br>               { id : number<br>               , name : String<br>               , email : String<br>               , age : number1<br>               , active : Bool<br>               , score : Float<br>               , city : String<br>               , country : String<br>               , role : String<br>               , notes : String<br>               }<br>           )<br><br>But `run` needs the 1st argument to be:<br><br>    () -&gt; List Record</pre> |

**TypeScript**

```
src/WrongRank/ExpectedOneDimensionalGotTwoDimensional.ts(16,46): error TS2322: Type '[{ id: number; name: string; email:
string; age: number; active: true; score: number; city: string; country: string; role: string; notes: string; }]' is not
assignable to type 'Record_'.
```

### ExpectedScalarGotList

| Elm 0.19.3 | Elm 0.19.4 |
| --- | --- |
| <pre>-- TYPE MISMATCH ----------------------- src/WrongRank/ExpectedScalarGotList.elm<br><br>The 1st argument to `run` is not what I expect:<br><br>25&#124;     run<br>26&#124;&gt;        (\() -&gt;<br>27&#124;&gt;            [ { id = 1<br>28&#124;&gt;            , name = "a"<br>29&#124;&gt;            , email = "a@example.com"<br>30&#124;&gt;            , age = 30<br>31&#124;&gt;            , active = True<br>32&#124;&gt;            , score = 1.5<br>33&#124;&gt;            , city = "x"<br>34&#124;&gt;            , country = "y"<br>35&#124;&gt;            , role = "admin"<br>36&#124;&gt;            , notes = ""<br>37&#124;&gt;            } ]<br><br>This argument is an anonymous function of type:<br><br>    ()<br>    -&gt; List<br>           { id : number<br>           , age : number1<br>           , city : String<br>           , name : String<br>           , role : String<br>           , email : String<br>           , notes : String<br>           , score : Float<br>           , active : Bool<br>           , country : String<br>           }<br><br>But `run` needs the 1st argument to be:<br><br>    () -&gt; Record</pre> | <pre>-- TYPE MISMATCH ----------------------- src/WrongRank/ExpectedScalarGotList.elm<br><br>The 1st argument to `run` is not what I expect:<br><br>25&#124;     run<br>26&#124;&gt;        (\() -&gt;<br>27&#124;&gt;            [ { id = 1<br>28&#124;&gt;            , name = "a"<br>29&#124;&gt;            , email = "a@example.com"<br>30&#124;&gt;            , age = 30<br>31&#124;&gt;            , active = True<br>32&#124;&gt;            , score = 1.5<br>33&#124;&gt;            , city = "x"<br>34&#124;&gt;            , country = "y"<br>35&#124;&gt;            , role = "admin"<br>36&#124;&gt;            , notes = ""<br>37&#124;&gt;            } ]<br><br>This argument is an anonymous function of type:<br><br>    ()<br>    -&gt; List<br>           { id : number<br>           , name : String<br>           , email : String<br>           , age : number1<br>           , active : Bool<br>           , score : Float<br>           , city : String<br>           , country : String<br>           , role : String<br>           , notes : String<br>           }<br><br>But `run` needs the 1st argument to be:<br><br>    () -&gt; Record</pre> |

**TypeScript**

```
src/WrongRank/ExpectedScalarGotList.ts(16,42): error TS2740: Type '{ id: number; name: string; email: string; age:
number; active: boolean; score: number; city: string; country: string; role: string; notes: string; }[]' is missing the
following properties from type 'Record_': id, name, email, age, and 6 more.
```

### ExpectedTwoDimensionalGotOneDimensional

| Elm 0.19.3 | Elm 0.19.4 |
| --- | --- |
| <pre>-- TYPE MISMATCH ----- src/WrongRank/ExpectedTwoDimensionalGotOneDimensional.elm<br><br>The 1st argument to `run` is not what I expect:<br><br>25&#124;     run<br>26&#124;&gt;        (\() -&gt;<br>27&#124;&gt;            [ { id = 1<br>28&#124;&gt;            , name = "a"<br>29&#124;&gt;            , email = "a@example.com"<br>30&#124;&gt;            , age = 30<br>31&#124;&gt;            , active = True<br>32&#124;&gt;            , score = 1.5<br>33&#124;&gt;            , city = "x"<br>34&#124;&gt;            , country = "y"<br>35&#124;&gt;            , role = "admin"<br>36&#124;&gt;            , notes = ""<br>37&#124;&gt;            } ]<br><br>This argument is an anonymous function of type:<br><br>    ()<br>    -&gt; List<br>           { id : number<br>           , age : number1<br>           , city : String<br>           , name : String<br>           , role : String<br>           , email : String<br>           , notes : String<br>           , score : Float<br>           , active : Bool<br>           , country : String<br>           }<br><br>But `run` needs the 1st argument to be:<br><br>    () -&gt; List (List Record)</pre> | <pre>-- TYPE MISMATCH ----- src/WrongRank/ExpectedTwoDimensionalGotOneDimensional.elm<br><br>The 1st argument to `run` is not what I expect:<br><br>25&#124;     run<br>26&#124;&gt;        (\() -&gt;<br>27&#124;&gt;            [ { id = 1<br>28&#124;&gt;            , name = "a"<br>29&#124;&gt;            , email = "a@example.com"<br>30&#124;&gt;            , age = 30<br>31&#124;&gt;            , active = True<br>32&#124;&gt;            , score = 1.5<br>33&#124;&gt;            , city = "x"<br>34&#124;&gt;            , country = "y"<br>35&#124;&gt;            , role = "admin"<br>36&#124;&gt;            , notes = ""<br>37&#124;&gt;            } ]<br><br>This argument is an anonymous function of type:<br><br>    ()<br>    -&gt; List<br>           { id : number<br>           , name : String<br>           , email : String<br>           , age : number1<br>           , active : Bool<br>           , score : Float<br>           , city : String<br>           , country : String<br>           , role : String<br>           , notes : String<br>           }<br><br>But `run` needs the 1st argument to be:<br><br>    () -&gt; List (List Record)</pre> |

**TypeScript**

```
src/WrongRank/ExpectedTwoDimensionalGotOneDimensional.ts(17,3): error TS2353: Object literal may only specify known
properties, and 'id' does not exist in type 'Record_[]'.
```
