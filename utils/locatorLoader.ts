
import { readFileSync } from 'node:fs';
import YAML from 'yaml';

export function loadLocators(filePath: string) {
    return YAML.parse(
        readFileSync(filePath, 'utf8')
    );
}
const locators = loadLocators('locators/sauceDemoLocators.yaml');

