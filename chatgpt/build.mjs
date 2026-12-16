// Package only the ChatGPT manifest, its server and the shared brand asset.
import { readFileSync, mkdtempSync, copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const root = dirname(fileURLToPath(import.meta.url));
const manifest = '.codex-plugin/plugin.json';
const read = path => JSON.parse(readFileSync(resolve(root, path), 'utf8'));
const plugin = read(manifest);
const servers = read('.mcp.json').mcpServers;
assert.deepEqual(Object.keys(servers), ['figment']);
assert.equal(servers.figment.url, 'https://figment.so/api/chatgpt-mac');
assert.equal(servers.figment.extensions['com.openai'].auth.type, 'oauth');
assert.deepEqual(servers.figment.extensions['com.openai'].auth.baseScopes, ['macs:read', 'macs:power']);
assert.equal(plugin.mcpServers, './.mcp.json');
assert.equal(plugin.skills, undefined);
const { review } = plugin.extensions['com.openai'];
assert.equal(review.commerce, false);
assert.equal(review.test_cases.positive.length, 5);
assert.equal(review.test_cases.negative.length, 3);
assert.deepEqual(new Set(review.test_cases.positive.map(t => t.tools_triggered)),
    new Set(['figment_list_macs', 'figment_get_mac', 'figment_open_mac', 'figment_start_mac', 'figment_stop_mac']));
assert.doesNotMatch(JSON.stringify([plugin, servers]), /api_key|contact_email|figment_(buy_credit|delete_mac|create_account|send_feedback|get_mac_access|get_feedback_reply)|stripe|\/api\/mcp/i);
const output = resolve(process.argv[2] || `figment-mac-chatgpt-${plugin.version}.zip`);
const work = mkdtempSync(resolve(tmpdir(), 'figment-chatgpt-'));
try {
    mkdirSync(resolve(work, '.codex-plugin'));
    for (const file of [manifest, '.mcp.json']) copyFileSync(resolve(root, file), resolve(work, file));
    copyFileSync(resolve(root, '../logo.png'), resolve(work, 'logo.png'));
    execFileSync('zip', ['-Xq', 'bundle.zip', manifest, '.mcp.json', 'logo.png'], { cwd: work });
    copyFileSync(resolve(work, 'bundle.zip'), output);
    console.log(output);
} finally {
    rmSync(work, { recursive: true });
}
