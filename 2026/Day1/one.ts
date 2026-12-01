import * as fs from 'node:fs';

interface Pair {
    n: number;
    c: number;
}

const getData = (fileName: string): string[] => {
  let data: string[] = [];

  fs.readFileSync(`${fileName}.txt`, 'utf-8').split('\n').map((line: string) => {
    data.push(line.replace("\r", ""));
  });

  return data;
}

const groupInput = (list: string[]) : Pair[] => {
    let numberCount: Pair[] = [];
    
    list.forEach(l => {
        let match = numberCount.find(nc => nc.n === +l);
        if(match){
            match.c++;
        } else {
            numberCount.push({n: +l, c: 1})
        }
    });

    numberCount.sort((a, b) => b.c - a.c);

    return numberCount;
}

const partOne = () => {
    const pairs = groupInput(getData('input'));
    console.log(pairs[0].n*pairs[1].n*pairs[2].n);
}

const partTwo = () => {
    const pairs = groupInput(getData('input'));
    const length = pairs.length;
    console.log(pairs[length - 1].n*pairs[length - 2].n*pairs[length - 3].n);
}

partOne();
partTwo();
