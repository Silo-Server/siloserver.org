import assert from 'node:assert/strict';
import { readFile, mkdtemp, copyFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { invitation, invitationServer } from '../public/join.js';
import { decorateDirectory } from './preview-banner.mjs';

test('only a complete invitation can open the fixed Silo scheme', () => {
  const code = Buffer.alloc(32).toString('base64url');
  const fragment = address => '#v1.' + Buffer.from(address).toString('base64url') + '.' + code;
  const valid = fragment('https://media.example.org/silo');
  assert.equal(invitationServer(valid), 'https://media.example.org/silo');
  assert.equal(invitation(valid), 'silo://join' + valid);
  for (const hash of ['', '#v2.x.y.z', valid + '.', valid.slice(0, -1), valid.slice(0, -1) + 'B',
    fragment('javascript:alert(1)'), fragment('https://example.org/'), fragment('https://user@example.org')]) {
    assert.equal(invitation(hash), null);
    assert.equal(invitationServer(hash), null);
  }
});

test('built pages preserve the private fragment boundary in production and previews', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'silo-links-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  for (const file of ['pair.html', 'join.html']) {
    await copyFile(join('dist', file), join(directory, file));
    const html = await readFile(join('dist', file), 'utf8');
    assert.match(html, /name="referrer" content="no-referrer"/);
    if (file === 'pair.html') assert.doesNotMatch(html, /<script\b|\son\w+=/i);
    else {
      assert.match(html, /src="\/join\.js"/);
      assert.match(html, /<details id="fallback" hidden>[\s\S]*id="warning"[\s\S]*<a id="open" aria-describedby="warning">[\s\S]*<\/details>/);
    }
  }
  assert.equal(await decorateDirectory(directory, { number: '1', url: 'https://example.org' }), 0);
});

test('built website keeps link associations separate from Sync credentials', async () => {
  const read = async name => JSON.parse(await readFile(join('dist/.well-known', name), 'utf8'));
  assert.deepEqual(await read('apple-app-site-association'), {
    applinks: { details: [{ appIDs: ['298TA5KFL8.org.siloserver.silo'], components: [{ '/': '/join' }, { '/': '/pair' }] }] }
  });
  const android = await read('assetlinks.json');
  assert.ok(Array.isArray(android) && android.length > 0);
  for (const app of android) {
    assert.deepEqual(app.relation, ['delegate_permission/common.handle_all_urls']);
    assert.equal(app.target.namespace, 'android_app');
    assert.equal(app.target.package_name, 'org.siloserver.silo');
    assert.ok(app.target.sha256_cert_fingerprints.length > 0);
    for (const cert of app.target.sha256_cert_fingerprints) assert.match(cert, /^([\dA-F]{2}:){31}[\dA-F]{2}$/);
  }
});
