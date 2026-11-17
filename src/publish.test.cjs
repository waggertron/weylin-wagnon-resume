const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

test("generation publishes the archive and preserves it when a later render fails", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "resume-publish-"));
  try {
    const source = path.join(root, "src");
    const outputs = path.join(root, "outputs");
    await fs.mkdir(source);
    for (const name of ["generate.tsx", "resume.tsx", "generate-onepage.tsx", "resume-onepage.tsx", "resume-data.ts", "package.json", "tsconfig.json", "assets"]) {
      await fs.cp(path.join(__dirname, name), path.join(source, name), { recursive: true });
    }
    await fs.symlink(path.join(__dirname, "node_modules"), path.join(source, "node_modules"), "dir");
    const generate = () => spawnSync(process.execPath, [path.join(__dirname, "node_modules/tsx/dist/cli.mjs"), path.join(source, "generate.tsx")], {
      cwd: root,
      encoding: "utf8",
    });

    const result = generate();
    assert.equal(result.status, 0, result.stderr);
    const archives = (await fs.readdir(outputs)).filter(name => /^\d{4}-\d{2}-\d{2}-resume-cv-weylin-wagnon\.pdf$/.test(name));
    assert.equal(archives.length, 1);
    const published = await fs.readFile(path.join(outputs, "resume.pdf"));
    assert.equal(published.subarray(0, 5).toString(), "%PDF-");
    assert.deepEqual(published, await fs.readFile(path.join(outputs, archives[0])));

    const compact = spawnSync(process.execPath, [path.join(__dirname, "node_modules/tsx/dist/cli.mjs"), path.join(source, "generate-onepage.tsx")], {
      cwd: root,
      encoding: "utf8",
    });
    assert.equal(compact.status, 0, compact.stderr);
    assert.deepEqual(await fs.readFile(path.join(outputs, "resume.pdf")), published);

    await fs.rm(path.join(source, "assets"), { recursive: true });
    assert.notEqual(generate().status, 0);
    assert.deepEqual(await fs.readFile(path.join(outputs, "resume.pdf")), published);
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});

test("compact generation creates its output directory without replacing the website PDF", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "resume-onepage-"));
  try {
    const source = path.join(root, "src");
    const outputs = path.join(root, "outputs");
    await fs.mkdir(source);
    for (const name of ["generate-onepage.tsx", "resume-onepage.tsx", "resume-data.ts", "package.json", "tsconfig.json", "assets"]) {
      await fs.cp(path.join(__dirname, name), path.join(source, name), { recursive: true });
    }
    await fs.symlink(path.join(__dirname, "node_modules"), path.join(source, "node_modules"), "dir");
    const result = spawnSync(process.execPath, [path.join(__dirname, "node_modules/tsx/dist/cli.mjs"), path.join(source, "generate-onepage.tsx")], {
      cwd: root,
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    const files = await fs.readdir(outputs);
    assert.equal(files.length, 1);
    assert.match(files[0], /^\d{4}-\d{2}-\d{2}-resume-cv-weylin-wagnon-onepage\.pdf$/);
    assert.equal((await fs.readFile(path.join(outputs, files[0]))).subarray(0, 5).toString(), "%PDF-");
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});
