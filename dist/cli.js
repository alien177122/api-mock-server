const args = process.argv.slice(2);
let spec = "openapi.json";
let port = 4010;
for (let i = 0; i < args.length; i++) {
    if (args[i] === "--spec")
        spec = args[++i];
    else if (args[i] === "--port")
        port = Number(args[++i]);
}
import("./server.js").then(m => m.startServer(spec, port));
export {};
