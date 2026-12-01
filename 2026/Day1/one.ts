import { getSingleLineStringArray } from "../../Helpers/fileReader";

interface Pair {
    n: number;
    c: number;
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
    const pairs = groupInput(getSingleLineStringArray('input.txt'));
    console.log(pairs[0].n*pairs[1].n*pairs[2].n);
}

const partTwo = () => {
    const pairs = groupInput(getSingleLineStringArray('input.txt'));
    const length = pairs.length;
    console.log(pairs[length - 1].n*pairs[length - 2].n*pairs[length - 3].n);
}

partOne();
partTwo();
