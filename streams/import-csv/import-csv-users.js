import { parse } from "csv-parse";
import fs from "node:fs";

const usersPath = new URL("./users.csv", import.meta.url);

const readableStream = fs.createReadStream(usersPath);

const parser = parse({
  delimiter: ",",
  fromLine: 2,
  skipEmptyLines: true,
});

async function run() {
  const linesParse = readableStream.pipe(parser);

  for await (const line of linesParse) {
    const [name, email] = line;

    await fetch("http://localhost:3333/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
      }),
    });

    // Uncomment this line to see the import working in slow motion (open the db.json)
    await wait(1000);
  }
}

run();
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
