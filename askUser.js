import promptSync from 'prompt-sync';

const prompt = promptSync();
export function askNumber(){
    let num= Number(prompt("trouvre le nombre que jai en tete entre 1 et 1000 : "));
    if (isNaN(num) || num < 1 || num > 1000) {
        console.log("veuillez entrer un nombre valide entre 1 et 1000.");
        return askNumber()();
    }
    return num;

}