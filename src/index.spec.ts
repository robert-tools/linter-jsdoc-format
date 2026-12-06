/**
 * 🧪 testing module
 * @version 1.0.0
 * @date 2026-12-06
 * @license MIT
 * @author Robert Willemelis <github.com/willi84>
 */
import { sample } from './index';

describe('@robert.tools/linter-jsdoc-format', () => {
    it('should return a linter-jsdoc-format string', () => {
        expect(sample('hello')).toBe('sample: hello');
    });

    it('should return a linter-jsdoc-format string with empty input', () => {
        expect(sample('')).toBe('sample: ');
    });
});
