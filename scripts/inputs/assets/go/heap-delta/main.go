package main

import (
	"encoding/json"
	"fmt"
	"io"
	"net"
	"net/http"
	_ "net/http/pprof"
	"os"
	"runtime"
	"time"
)

// Enough copies of the ~600 KB assets/shared/twitter.json that the cache
// dominates the heap.
const documentCount = 40

type cache struct {
	decoded []any
	encoded [][]byte
}

func (c *cache) fill(data []byte) {
	for range documentCount {
		var document any
		if err := json.Unmarshal(data, &document); err != nil {
			panic(err)
		}
		c.decoded = append(c.decoded, document)
	}
}

// Replaces each decoded document with its smaller encoding.
func (c *cache) compact() {
	for _, document := range c.decoded {
		encoded, err := json.Marshal(document)
		if err != nil {
			panic(err)
		}
		c.encoded = append(c.encoded, encoded)
	}
	c.decoded = nil
}

// The handler subtracts a profile taken when the request arrives from one taken
// `seconds` later, so what the program frees between the two is negative.
func requestHeapDelta(address, path string) error {
	response, err := http.Get("http://" + address + "/debug/pprof/heap?seconds=4")
	if err != nil {
		return err
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusOK {
		return fmt.Errorf("unexpected status: %s", response.Status)
	}
	out, err := os.Create(path)
	if err != nil {
		return err
	}
	defer out.Close()
	_, err = io.Copy(out, response.Body)
	return err
}

func main() {
	if len(os.Args) != 3 {
		fmt.Fprintln(os.Stderr, "usage: heap-delta <out-file> <json-file>")
		os.Exit(2)
	}
	runtime.MemProfileRate = 4096
	data, err := os.ReadFile(os.Args[2])
	if err != nil {
		panic(err)
	}
	listener, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		panic(err)
	}
	go http.Serve(listener, nil)

	var documents cache
	documents.fill(data)
	// A heap profile reports the heap as of the last garbage collection.
	runtime.GC()

	done := make(chan error)
	go func() { done <- requestHeapDelta(listener.Addr().String(), os.Args[1]) }()
	// Leaves the handler time to take its first profile.
	time.Sleep(time.Second)
	documents.compact()
	runtime.GC()
	if err := <-done; err != nil {
		panic(err)
	}
	runtime.KeepAlive(documents)
}
