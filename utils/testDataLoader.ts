
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export function loadTestData<T>(
    appName: string,
    fileName: string
): T {

    const filePath = resolve(
        process.cwd(),
        'test-data',
        appName,
        fileName
    );

    return JSON.parse(
        readFileSync(filePath, 'utf8')
    ) as T;
}
