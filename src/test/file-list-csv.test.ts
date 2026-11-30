import * as assert from 'assert';
import { buildFileListCsv } from '../utils/file-list-csv';

describe('buildFileListCsv', () => {
    it('formats a header and one file path per line', () => {
        const csv = buildFileListCsv([
            { path: 'reports/2026.csv' },
            { path: 'images/photo one.jpg' }
        ]);

        assert.strictEqual(
            csv,
            'file_path\nreports/2026.csv\nimages/photo one.jpg\n'
        );
    });

    it('escapes commas and quotes', () => {
        const csv = buildFileListCsv([{ path: 'reports/a,"b".csv' }]);

        assert.strictEqual(csv, 'file_path\n"reports/a,""b"".csv"\n');
    });
});
