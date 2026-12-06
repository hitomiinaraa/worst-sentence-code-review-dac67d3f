import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line = "Your test passes because you mocked the database, the clock, and the bug.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);

// A single sentence goes out exactly as written above.
