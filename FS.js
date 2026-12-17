
import fs from 'fs';

//createFile:-

fs.writeFile('message.txt', 'Hello! I am learning Node.js', (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('File created successfully!');
    }
});

fs.writeFile('hello.text', "hello" , (err)=>{
if(err){
    console.log(err)
}else{
    console.log("hello created!")
}
})

fs.writeFile('randam.text','random',(err)=>{
    if(err){
        console.log("err")
    }else{
        console.log("created successfully")
    }
})


//ReadFile:-
fs.readFile('message.txt', 'utf8', (err,data)=>{
    if(data){
        console.log(data)
    }else{
        console.log(err)
    }
})


//UpdateFile:-
fs.writeFile('hello.text' , 'hello Miss fabiha' , (err,data)=>{
     if(data){
        console.log(data)
    }else{
        console.log(err)
    }
})


//Delete:-
// fs.unlink('randam.text',(err)=>{
//      if(err){
//         console.log(err);
//     }else{
//         console.log("deleted successfully!");
//     }
// });
