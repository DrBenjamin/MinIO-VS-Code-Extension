import * as assert from 'assert';
import { formatFileSize } from '../utils/file-size';

describe('formatFileSize', () => {
    it('formats byte counts without a decimal', () => {
        assert.strictEqual(formatFileSize(0), '0 B');
        assert.strictEqual(formatFileSize(512), '512 B');
    });

    it('formats larger sizes with a readable unit', () => {
        assert.strictEqual(formatFileSize(1024), '1.0 KB');
        assert.strictEqual(formatFileSize(1536), '1.5 KB');
        assert.strictEqual(formatFileSize(5 * 1024 * 1024), '5.0 MB');
    });
});
