import { writeFile, readFile } from 'node:fs/promises';
import { stringify, parse } from 'ini';

async function loadConfigIni(): Promise<Record<string, Record<string, string>>> {
    const __INI_FILE_NAME = process.env.INI_FILE;

    let text = await readFile(__INI_FILE_NAME, {
        encoding: 'utf-8'
    })

    const config: Record<string, Record<string, string>> = parse(text);
    return config;
}

export default loadConfigIni;