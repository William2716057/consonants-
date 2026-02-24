const s: string = readline();

let final: string = "";
const vowels: string = "aeiouAEIOU";

for (let i = 0; i < s.length; i++) {
    if (!vowels.includes(s[i])) {
        final += s[i];
    }
}

console.log(final)
