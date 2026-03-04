import { readFile } from 'node:fs/promises';
import { parse } from 'ini';
async function loadConfigIni() {
    const __INI_FILE_NAME = process.env.INI_FILE;
    let text = await readFile(__INI_FILE_NAME, {
        encoding: 'utf-8'
    });
    const config = parse(text);
    return config;
}
export default loadConfigIni;
//# sourceMappingURL=loaderIni.js.map