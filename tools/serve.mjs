// local preview server
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
const server = createServer(async (req, res) => {
  const p = join(".", req.url === "/" ? "/index.html" : req.url);
  try {
    const data = await readFile(p);
    res.writeHead(200);
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("not found");
  }
});
server.listen(1992, () => console.log("http://localhost:1992"));
