import leftPad from 'left-pad';
import fs from 'fs';
import { titleCase } from 'title-case';


let text = '';
for (let i = 1; i <= 15; i++) {
    let currentText = "hello world";

    if (i % 2 !== 0) {
        currentText = titleCase(currentText); 
    }

    text += leftPad(currentText, 11 + i) + '\n';
}


fs.writeFileSync('helloWorld.txt', text);
