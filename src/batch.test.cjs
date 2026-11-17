const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

test("batch generation reports partial failure, continues, and succeeds after the output is repaired", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "resume-batch-"));
  try {
    const source = path.join(root, "src");
    const outputs = path.join(root, "outputs", "resumes");
    await fs.mkdir(source);
    for (const name of await fs.readdir(__dirname)) {
      if (/\.tsx?$/.test(name) || ["package.json", "assets"].includes(name)) {
        await fs.cp(path.join(__dirname, name), path.join(source, name), { recursive: true });
      }
    }
    await fs.symlink(path.join(__dirname, "node_modules"), path.join(source, "node_modules"), "dir");
    const blockedName = "Weylin_Wagnon_resume_whatnot_software-engineer-discovery-search.pdf";
    const blockedPath = path.join(outputs, blockedName);
    await fs.mkdir(blockedPath, { recursive: true });
    const generate = () => spawnSync(process.execPath, [path.join(__dirname, "node_modules/tsx/dist/cli.mjs"), path.join(source, "generate-batch.tsx")], {
      cwd: root,
      encoding: "utf8",
      timeout: 120_000,
    });

    const partial = generate();
    assert.ifError(partial.error);
    assert.equal(partial.signal, null);
    const expectedCount = Number(partial.stdout.match(/Generating (\d+) customized resumes/)?.[1]);
    assert.ok(expectedCount > 100, partial.stdout);
    const partialIndex = JSON.parse(await fs.readFile(path.join(outputs, "index.json"), "utf8"));
    assert.equal(partialIndex.length, expectedCount - 1);
    assert.ok(!partialIndex.some(entry => entry.filename === blockedName));
    assert.ok(partialIndex.some(entry => entry.company === "Amazon"), "the final role still renders after the first fails");
    const lastPDF = await fs.readFile(path.join(outputs, partialIndex.at(-1).filename));
    assert.equal(lastPDF.subarray(0, 5).toString(), "%PDF-");
    assert.match(partial.stderr, /FAILED:/);
    assert.equal(partial.status, 1, "a partially failed batch must exit nonzero");

    await fs.rm(blockedPath, { recursive: true });
    const repaired = generate();
    assert.ifError(repaired.error);
    assert.equal(repaired.status, 0, repaired.stderr);
    const completeIndex = JSON.parse(await fs.readFile(path.join(outputs, "index.json"), "utf8"));
    assert.equal(completeIndex.length, expectedCount);
    assert.ok(completeIndex.some(entry => entry.filename === blockedName));
    assert.equal((await fs.readFile(blockedPath)).subarray(0, 5).toString(), "%PDF-");
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});
