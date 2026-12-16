module Inventory

open System
open System.Threading
open Argu

type Arg =
    | [<Mandatory>] Name of string
    | Count of int
    | Tag of string

    interface IArgParserTemplate with
        member this.Usage =
            match this with
            | Name _ -> "the name"
            | Count _ -> "the count"
            | Tag _ -> "a tag (repeatable)"

type Item =
    { Name: string
      Count: int
      Tags: string list
      Reprice: decimal -> decimal }

let mutable private inventory: Map<string, Item> = Map.empty

[<EntryPoint>]
let main _ =
    let parser = ArgumentParser.Create<Arg>(programName = "inventory")

    for id in 1..2000 do
        let argv =
            [| "--name"; $"item-{id}"; "--count"; string (id % 50)
               "--tag"; "fragile"; "--tag"; $"aisle-{id % 12}" |]
        let results = parser.Parse(argv, raiseOnUsage = false)
        let discount = decimal (id % 5) / 10m
        let item =
            { Name = results.GetResult Name
              Count = results.GetResult Count
              Tags = results.GetResults Tag
              Reprice = fun price -> price * (1m - discount) }
        inventory <- Map.add item.Name item inventory

    // The caller collects the heap, then ends the process.
    printfn "ready: %d items" inventory.Count
    Thread.Sleep Timeout.Infinite

    GC.KeepAlive parser
    0
