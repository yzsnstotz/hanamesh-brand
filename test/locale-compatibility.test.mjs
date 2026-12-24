import assert from 'node:assert/strict';
import test from 'node:test';
import semver from 'semver';
import manifest from '../packages/hanamesh-brand-locales/package.json' with {type: 'json'};

test('the language pack retains 0.2.2 and admits only the verified 0.3 release candidates', () => {
  const range = manifest.peerDependencies['@deepseek-ai/dsh-client-locale'];
  for (const version of ['0.2.2-rc.1', '0.2.2-rc.5', '0.2.2', '0.3.0-rc.4', '0.3.0-rc.5']) {
    assert.ok(semver.satisfies(version, range, {includePrerelease: true}), version);
  }
  for (const version of ['0.3.0-rc.3', '0.3.0-rc.4.1', '0.3.0-rc.6', '0.3.0', '0.4.0-alpha.1']) {
    assert.equal(semver.satisfies(version, range, {includePrerelease: true}), false, version);
  }
});
