// Example: Convert a string to a Buffer and output its JSON representation

const buf = Buffer.from("hello");

// Convert the buffer to a JSON object
const json = buf.toJSON();

// Pretty print the JSON
console.log("Buffer JSON representation:", JSON.stringify(json, null, 2));
