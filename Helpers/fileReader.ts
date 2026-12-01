import * as fs from 'node:fs';

export const getSingleLineStringArray = (fileName: string): string[] => {
  let data: string[] = [];

  fs.readFileSync(`${fileName}`, 'utf-8').split('\n').map((line: string) => {
    data.push(line.replace("\r", ""));
  });

  return data;
}