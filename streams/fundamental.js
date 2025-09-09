// Streams ->

// process.stdin
//   .pipe(process.stdout)

import { Readable, Transform, Writable } from "node:stream";

const DEFAULT_DELAY_MS = 1000;

/**
 * A custom Readable stream that emits a sequence of numbers,
 * one at a time, as Buffers.
 */
class NumberGeneratorStream extends Readable {
  constructor({ start = 1, end = 100, delay = DEFAULT_DELAY_MS } = {}) {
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

class MultiplyByTenStream extends Writable {
  // stream de escrita nao retorna nada, so processa o dado
  // chunk -> pedaco que a gente leu da stream de leitura
  // encoding -> como que essa informacao esta codificada
  // callback -> Funcao que a stream de escrita precisa chamar quando ela terminar
  _write(chunk, encoding, callback) {
    const num = Number(chunk.toString());

    if (isNaN(num)) {
      console.error(`Invalid number encountered: ${chunk.toString()}`);
      return callback(new Error("Invalid number"));
    }

    console.log(`Processed: ${num * 10}`);
    callback();
  }
}

class InvertNumberStream extends Transform {
  _transform(chunk, encoding, callback) {
    const num = Number(chunk.toString());

    if (isNaN(num)) {
      return callback(
        new Error(`Invalid number received: ${chunk.toString()}`)
      );
    }

    const inverted = num * -1;
    callback(null, Buffer.from(String(inverted), "utf8"));
  }
}
new NumberGeneratorStream({ start: 1, end: 20, delay: 500 })
  .pipe(new InvertNumberStream())
  .pipe(new MultiplyByTenStream());
