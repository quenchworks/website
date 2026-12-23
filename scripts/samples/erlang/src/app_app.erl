-module(app_app).
-behaviour(application).
-export([start/2, stop/1]).
start(_, _) -> io:format("sample ok ~s~n", [jsx:encode([1])]), init:stop(), {ok, spawn(fun() -> receive _ -> ok end end)}.
stop(_) -> ok.
