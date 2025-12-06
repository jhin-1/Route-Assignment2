const path = require('path');
const fs = require('fs')
const {EventEmitter} = require('events')
const os = require('os');

// i create this variable to play with him for all function
let mypathAbsolute = "C:\\Users\\POwER STORE\\Desktop\\assigment_2\\index.js";
let mypathrelative = '.\\Desktop\\assigment_2\\index.js' 
const events = new EventEmitter ()
// 1

function get_file_path(){
    let file_path = {
        file: __filename,
        dir: __dirname
    }
    return file_path;
}
console.log(get_file_path());

// 2

function getfilename(p){
    let filename = path.basename(p);
    return filename;
}
console.log(getfilename(mypathAbsolute));

// 3
let path_object = path.parse(mypathAbsolute);

function transfer_path_object (ob){
    let p = path.format(ob);
    return p ;
}
console.log(transfer_path_object(path_object));

// 4 

function get_extension_file(f){
    return path.extname(f)
}
console.log(get_extension_file(mypathAbsolute));

// 5 
function get_extension_file_name(f){
    
    return{
        Name: path.basename(f),
        Ext: path.extname(f),
    } ;
}
console.log(get_extension_file_name(mypathAbsolute));

// 6

function checks_pathAbsolute(p){
    return path.isAbsolute(p)
}
console.log(checks_pathAbsolute(mypathAbsolute))

// 7 

function joinSegments(...segments) {
    return path.join(...segments);
}
console.log(joinSegments("src", "components", "App.js"));

// 8 
function transfer_path_re(ab){
    return path.resolve(ab)
}
console.log(transfer_path_re(mypathrelative))

// 9
let p1 = './folder1 '
let p2 = 'folder2/file.txt'
function join_path(p1,p2){
    return path.join(p1,p2)
}
console.log(join_path(p1,p2))

// 10
function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log("Error:", err.message);
    } else {
      console.log("File deleted successfully!");
    }
  });
}
console.log(deleteFileAsync)

// 11

function createFolderSync(folder) {
  try {
    fs.mkdirSync(folder);
    console.log("Success");
  } catch (error) {
    console.log("Error:", error.message);
  }
}
createFolderSync('myfolder')

// 12
function event_message(){
    events.on('start',(msg)=>{
    console.log(msg)  
    })
    events.emit('start','Welcome event triggered!')
}
event_message()

// 13
function login_event(username){
    events.on('login',(msg)=>{
    console.log(msg)  
    })
    events.emit('login',`User logged in: ${username}`)
}
login_event('Ahmed')

// 14 
function readFile(path) {
  try {
    const data = fs.readFileSync(path, 'utf8');
    console.log(data);
  } catch (err) {
    console.error(err.message);
  }
}
readFile('note.txt')

//15 
function writefile(filepath){
    try{
         fs.writeFileSync(filepath,'Async save');
         console.log('written')
    }catch(error){
        console.log(error.message)
    }
}
writefile('fileWrite.txt')

//16
function checkExists(path) {
  return fs.existsSync(path);
}
console.log(checkExists("note.txt"));

// 17
function getSystemInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch(),
  };
}
console.log(getSystemInfo());