defmodule App.MixProject do
  use Mix.Project
  def project, do: [app: :app, version: "1.0.0", elixir: "~> 1.15", deps: [{:jason, "~> 1.4"}]]
  def application, do: [mod: {App, []}]
end
