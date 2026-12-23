import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const dir = new URL('../styles/', import.meta.url);

// Another Character's pinned content is hidden by one `display: none !important`; a theme rule that forces
// `display` on every .pinned-content outranks it and leaks Rix's spells onto every sheet.
describe('pinned content styles', () => {
    it('never forces display on hidden pinned content', () => {
        const offenders = readdirSync(dir).filter(name => name.endsWith('.css')).flatMap(name =>
            readFileSync(new URL(name, dir), 'utf8').split('\n')
                .filter(line => /\.pinned-content(?!:not\(\.pinned-inactive\)|\.pinned-inactive)[^{]*\{[^}]*display:[^;}]*!important/.test(line)
                    && !/\.pinned-content[^{]*>/.test(line))
                .map(line => `${name}: ${line.trim()}`));
        expect(offenders).toEqual([]);
    });
});
