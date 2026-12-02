const crypto = require("crypto");
const fs = require("fs")
const fsPromises = require("fs/promises")

async function main() {
    const poemData = await fsPromises.readFile("assets/poem.txt", {
        encoding:"utf8"
    });
    console.log(poemData);

}


fs.writeFileSync("assets/output.txt", "Hello, freeCodeCamp!");
fs.appendFileSync("assets/output.txt", "\nCoding in the rain!")

const exists = fs.existsSync("assets/output.txt");
console.log(exists);

console.log(fs.readdirSync("assets"));

const buf = Buffer.from("Hello, Node!");
console.log(buf);
console.log(buf.toString("hex"));
console.log(buf.toString("base64"));

const buf2 = Buffer.alloc(8, 0xff);
console.log(buf2);

const decoded = Buffer.from("ZnJlZUNvZGVDYW1w", "base64").toString("utf8");
console.log(decoded);

const hash = crypto.createHash("sha256").update("freeCodeCamp!").digest("hex");
console.log(hash)

const random = crypto.randomBytes(16).toString("hex");
console.log(random);

const id = crypto.randomUUID();
console.log(id);

const os = require("os");
const platform = os.platform();
const arch = os.arch();
const host = os.hostname();
const mem = os.totalmem();
const freemem = os.freemem();
const uptime = os.uptime();

console.log(platform);
console.log(arch);
console.log(host);

console.log(mem);
console.log(freemem);
console.log(uptime);

console.log(os.cpus().length);

const path = require("path");

const fullPath = path.join(__dirname, "assets", "poem.txt");
const filePath = path.join(__dirname, "assets", "poem.txt");
console.log(fullPath);

console.log(path.basename(filePath));
console.log(path.dirname(filePath));
console.log(path.extname(filePath));

console.log(path.join("assets", "..", "server.js"));
console.log(path.resolve("assets", "..", "server.js"));

const parts = path.parse(filePath)
console.log(parts)

console.log(process.version);
console.log(process.platform);
console.log(process.env.NODE_ENV);

console.log(process.argv);
console.log(process.argv[2]);

process.stdout.write("Hello ");
process.stdout.write("World\n");
process.stderr.write("Something went wrong\n");
process.stdout.write("Hello from stdout\n");
process.stderr.write("Hello from stderr\n");

const readable = fs.createReadStream("assets/poem.txt", { encoding:"utf8" });

readable.on("data", (chunk) => {
    console.log(chunk);
});

readable.on("end", () => {
    console.log("Done reading");
});

const writable = fs.createWriteStream("assets/stream-output.txt");
//writable.write("First chunk\n");
//writable.write("Second chunk\n");
//writable.end();

readable.pipe(writable);