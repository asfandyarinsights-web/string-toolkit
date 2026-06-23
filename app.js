const textarea=document.getElementById("text-area");

const total_characters=document.getElementById("characters");

const total_words=document.getElementById("words");

const total_lines=document.getElementById("lines");

const capitalize_button=document.getElementById("btn-capitalize");

const removespacebutton=document.getElementById("btn-spaces");

const words_sentenes_countbtn=document.getElementById("btn-count");

const findreplacebtn=document.getElementById("btn-replace");

const reversebtn=document.getElementById("btn-reverse");

const extractbtn=document.getElementById("btn-extract");

let resultsdiv=document.getElementById("result-div");

let find=document.getElementById("find-text");
let replace=document.getElementById("replace-with");
const replacebtn=document.getElementById("findreplacebtn");

const findreplacediv=document.getElementById("FindBox");

findreplacediv.style.visibility="hidden";

function countcharacters(string){
    let characters =string.length;
    return characters;
}
function countwords(string){
    let words=0;
    if(string.length==0){
        return words=0;
    }
    else{
    words=string.split(" ").length;
    return words;
    }
}
function capitalizeString(string){
    if(string===string.toLowerCase()){
        return string.toUpperCase();
    }
    else if(string===string.toUpperCase()){
        return string.toLowerCase();
    }
    else if(string===string.toUpperCase() && string===string.toLowerCase()){ 
        return string;
    }
     
}

function countlines(string){
    if(string.length==0){
        return 0;
    }
    else{
    let linecount=string.split("\n").length;
    return linecount;
    }
}
function checkTextArea(){
    if(textarea.value!=""){
        return true
    }
    else{
        return false;
    }
}
function readingTime(string){
        let words=string.split(" ").length;
        let totalTime=(words/200);
        if(totalTime<1){
            totalTime=totalTime*60;
            return `${totalTime} Seconds`;
        }
        else{
        return `${totalTime} Minutes`;

        }
}
let count=0;
function countSentence(string){
    // let s1="Asfand Is Good Boy.He IS Such a Nice Person. Im Also Bad Person baby.";
    if(string.includes(".")){
        count=string.split(".").length-1;
        return `Sentences In Text Are : ${count}`;
    }
    else if(!string.includes(".")){
        return `No Sentences With "." In Text Area`;
    }
 }
 function findReplace(string,oldworld,newword){
    if(string.length!==0){
        let pattern=new RegExp(oldworld,"gi");//regex pattern to search world entirely and no senstivity;
        if(pattern.test(string)){
            let replacedname=string.replace(pattern,newword);
            return replacedname;
        }
        else{
            alert(`Not Such Words In TextArea`);
            return `Not Found....!`;
        }
    }
    else{
        return alert("TextArea is Empty");
    }
}
function reverseString(string){
        let splitstring=string.split("");
        let reversesplit=splitstring.reverse();
        let reveredString=reversesplit.join("");
        return reveredString;
}
function removeSpace(string){
    if(string===string.trim()){
    return string.trim();
    }
    else{
        return string;
    }
}
function extractMailURL(string){
    let emailpattern =/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g; //email pattern
    let urlpattern = /https?:\/\/[^\s]+/g;//url pattern
    
    let email =(string.match(emailpattern));
    let url=(string.match(urlpattern));

    if(email && url){ //email is not null so true so does url true
        return `Email Is : ${email} <br>
                Url Is : ${url}`;
    }
    else if(email &&!url){ //email is true check url its false but make it true so do this
        console.log(`Email Is ${email}`);
        console.log('Url Not Found');
         return `Email : ${email} <br>
                Url : Not Founded`;
    }
    else if(!email && url){ //email is false but make it true so both true
        console.log(`Email Not Found`);
        console.log(`Url ${url}`);
         return `Email Not Founded <br>
                Url : ${url}`;
    }
    else if(!email && !url){ //both false make them both true
        console.log("No Email Or Url Found");
         return `No <b>EMAIL</b> Founded Inside Text Area <br>
                No <b>URL</b> Founded Inside Text Area`;
    }
}
// TextArea Operations
textarea.addEventListener("input",function(){
    // console.log(textarea.value);
    total_characters.innerHTML=`Characters : ${countcharacters(textarea.value)}`;
    total_words.innerHTML=`Words : ${countwords(textarea.value)}`;
    total_lines.innerHTML=`Lines : ${countlines(textarea.value)}`;

    //console.log(countwords(textarea.value));
    console.log(countlines(textarea.value));

});
// Button Operations
capitalize_button.addEventListener("click",function(){
    if(checkTextArea()){
    textarea.value=capitalizeString(textarea.value);
    }
    else{
        alert("Text Area Is Empty");
    }
});
words_sentenes_countbtn.addEventListener("click",function(){
    if(checkTextArea()){
      console.log(countSentence(textarea.value));
      console.log(readingTime(textarea.value));
      resultsdiv.innerHTML=`Words : ${countwords(textarea.value)}<br>
                            Characters : ${countcharacters(textarea.value)}<br>
                            Sentences : ${countSentence(textarea.value)} <br>
                            Reading Time : ${readingTime(textarea.value)}`;
    }
    else{
        alert("Text Area Is Empty");
        
    }
});

findreplacebtn.addEventListener("click",function(){
    findreplacediv.style.visibility="visible";
    console.log("Visible");
});
replacebtn.addEventListener('click',function(){
    if(checkTextArea()){
        if(find.value!="" && replace.value!=""){
    resultsdiv.innerHTML=`Swap Text : ${findReplace(textarea.value,find.value,replace.value)}`;
        }
        else{
            alert(`Enter Find Or Replace Text`);
        }
    }
    else{
        alert('Text Area is Empty');
    }
});
reversebtn.addEventListener("click",function(){
    if(checkTextArea()){
        resultsdiv.innerHTML=`Reverse Text Is : ${reverseString(textarea.value)}`;
    }
    else{
        alert("Empty TextArea");
    }
});

removespacebutton.addEventListener("click",function(){
    if(checkTextArea()){
    resultsdiv.innerHTML=`Space Removed : ${removeSpace(textarea.value)}`;

    }
    else{
        alert("Empty TextArea");
        
    }
});
extractbtn.addEventListener("click",function(){
    if(checkTextArea()){
    resultsdiv.innerHTML=`Founded :<br>${extractMailURL(textarea.value)}`;
    }
    
    else{
        alert("Empty TextArea");
        
    }
})