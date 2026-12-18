import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const lines = readFileSync(join(root, 'keykit.manifest'), 'utf8').split('\n').filter((l) => l && !l.startsWith('#'));
const listed = lines.map((l) => l.split(' ')[0]);

test('manifest: every listed file exists and names at least one app', () => {
    for (const line of lines) {
        const [path, ...apps] = line.split(' ');
        assert.ok(existsSync(join(root, path)), `${path} is listed but missing`);
        assert.ok(apps.length > 0, `${path} has no apps`);
    }
    assert.equal(new Set(listed).size, listed.length, 'a path is listed twice');
});

test('manifest: every shared file in the repo is listed, so nothing is left out of a sync', () => {
    const found = [];
    for (const dir of ['js', 'family', 'css', 'vendor/libsodium', 'tests']) {
        for (const name of readdirSync(join(root, dir))) {
            const path = `${dir}/${name}`;
            if (statSync(join(root, path)).isFile() && !path.endsWith('.test.mjs')) found.push(path);
        }
    }
    assert.deepEqual(found.sort(), [...listed].sort());
});
