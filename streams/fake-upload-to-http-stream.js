import { Readable } from "node:stream";

const DEFAULT_DELAY_MS = 1000;

/**
 * A custom Readable stream that emits numbers as Buffers,
 * one at a time, with an optional delay between emissions.
 */
class NumberStream extends Readable {
  constructor({ start = 1, end = 5, delay = DEFAULT_DELAY_MS } = {}) {
    super();
    this.current = start;
    this.end = end;
    this.delay = delay;
  }

  _read() {
    const value = this.current++;

    setTimeout(() => {
      if (value > this.end) {
        this.push(null); // Signals the end of the stream
      } else {
        this.push(Buffer.from(String(value), "utf8"));
      }
    }, this.delay);
  }
}

async function sendStream() {
  try {
    const stream = new NumberStream({ start: 1, end: 5, delay: 1000 });

    const response = await fetch("http://localhost:3334", {
      method: "POST",
      body: stream,
      duplex: "half", // Required for streaming request bodies in Node.js
    });

    const data = await response.text();
    console.log("Server response:", data);
  } catch (error) {
    console.error("Error sending stream:", error.message);
  }
}

// Run the function
sendStream();
