defmodule App do
  use Application
  def start(_type, _args) do
    IO.puts("sample ok " <> Jason.encode!(%{a: 1}))
    System.halt(0)
  end
end
