using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading;

using Newtonsoft.Json;
using Newtonsoft.Json.Linq;

namespace Store
{
    class Order
    {
        public int Id { get; set; }
        public string Customer { get; set; }
        public DateTime PlacedAt { get; set; }
        public List<OrderLine> Lines { get; set; }
    }

    class OrderLine
    {
        public string Sku { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public string[] Tags { get; set; }
        public Größe Package { get; set; }
    }

    class Größe
    {
        public int Breite { get; set; }
        public int Höhe { get; set; }
    }

    // Keeps the document each order was parsed from, so most of the heap is
    // Newtonsoft.Json's tokens.
    static class OrderCache
    {
        static readonly Dictionary<int, JObject> Documents = new();

        public static void Add(string json)
        {
            var document = JObject.Parse(json);
            Documents.Add((int)document["Id"], document);
        }

        public static int Count => Documents.Count;
    }

    class ReportSubscriber
    {
        readonly byte[] buffer = new byte[256 * 1024];

        public void OnOrder(Order order) => buffer[order.Id % buffer.Length]++;
    }

    static class Program
    {
        static event Action<Order> OrderPlaced;

        static readonly decimal[,] ShippingRates = new decimal[12, 24];

        static Order MakeOrder(int id) => new Order
        {
            Id = id,
            Customer = $"customer-{id % 97}",
            PlacedAt = DateTime.UnixEpoch.AddMinutes(id),
            Lines = Enumerable.Range(0, 4).Select(line => new OrderLine
            {
                Sku = $"sku-{id * 31 % 211}-{line}",
                Quantity = line + 1,
                Price = 9.99m * (line + 1),
                Tags = new[] { "fragile", $"warehouse-{id % 7}" },
                Package = new Größe { Breite = id % 13, Höhe = line },
            }).ToList(),
        };

        static void Main()
        {
            for (int i = 0; i < 4; i++)
            {
                OrderPlaced += new ReportSubscriber().OnOrder;
            }

            var recent = new Queue<Order>();
            var archive = new StringBuilder();
            for (int id = 0; id < 800; id++)
            {
                string json = JsonConvert.SerializeObject(MakeOrder(id));
                archive.Append(json);
                OrderCache.Add(json);

                var order = JsonConvert.DeserializeObject<Order>(json);
                recent.Enqueue(order);
                OrderPlaced(order);
            }

            // The caller collects the heap, then ends the process.
            Console.WriteLine($"ready: {OrderCache.Count} orders");
            Thread.Sleep(Timeout.Infinite);

            GC.KeepAlive(recent);
            GC.KeepAlive(archive);
        }
    }
}
