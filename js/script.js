const output = document.querySelector('#output');
const submit = document.querySelector('#submit');
let strOutput = "";

//let computedKey = prompt("is he a seller or a buyer?", "buyer");

let obj = {
    name: "Donald Trump",
    age:  70,
    "like birds": true,
  //  [computedKey]: true,
};

obj.isAdmin = true;
//delete obj.age;
console.log("like birds: " + obj['like birds']);
obj['like birds'] = false;
console.log("like birds: " + obj['like birds']);

let key1 = "like birds";
delete obj[key1];

function addMoreKeyValuePair(key, value){
    obj[key] = value;
    return obj;
}

addMoreKeyValuePair("president", true);

function createNewObject(...str){
    return {
        str,
        name: "eminem",
        age: 60,
    }
}
const obj2 = createNewObject("white", "singer", "grandfather", "goat");
obj2.profession = "rapper";
console.log(obj2);

console.log(`is there a key "name" in obj2: ${"name" in obj2}`);
console.log(obj2.str[2]);

for(let key in obj2){
    console.log(`${key}: ${obj2[key]}`);
}

//to display object in the textarea
submit.addEventListener('click', event => {
    event.preventDefault();

    strOutput = convertObjectToString(obj);
    output.textContent = strOutput;
});

function convertObjectToString(theObj){
    //const str = JSON.stringify(theObj);
    const arr = Object.entries(theObj);
    let text = "";
    let counter = 0;

    arr.forEach(element => {
        text += `${++counter}. ${element} \n`;
    });
    return text;
}
