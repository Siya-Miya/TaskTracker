const fs = require('fs');
const path = require('path');
const filepath = path.join(__dirname, 'tasks.json');

function initializeStorage(){
    if (!fs.existsSync(filepath)){

        fs.writeFileSync(filepath,JSON.stringify([]));
    }
}

function loadTasks() {
    try {
        const data = fs.readFileSync(filepath, 'utf8');
        return JSON.parse(data);
    }
    catch (error) {
        console.log("Could not read tasks. The JSON file may be corrupted.");
        return [];
    }
}

function saveTasks(tasks){
    const data = JSON.stringify(tasks,null,2)
    fs.writeFileSync(filepath,data)
}

initializeStorage()

function main(){
const argv = process.argv.slice(2);
const command = argv[0];
const description = argv[1];


if(command == "add"){

   if(!description){
        console.log("please provide a description")
        return;
    }
  
  let tasks = loadTasks()

  const id = tasks.length === 0
  ? 1
  : Math.max(...tasks.map(task => task.id)) + 1

  tasks.push({
    id: id,
    description: description,
    status: "todo",
    createdAt: new Date().toISOString(),
    lastUpdate: null
  })

  saveTasks(tasks);



    console.log('new task list', tasks)
}
else if(command == "delete"){

    let tasks = loadTasks()

    const id =Number(argv[1]);

 if (!Number.isInteger(id) || id <= 0) {
    console.log("Please provide a valid ID");
    return;
}

    const task = tasks.find(task => task.id === id)

    if(!task){
        console.log('this task does not exist')
        return
    }

    tasks = tasks.filter(task => task.id !== id )

    saveTasks(tasks);

    console.log('task has been deleted')
}
else if(command == "update"){
    const tasks = loadTasks();
    const id = Number(argv[1]);
    const description = argv[2];

    if (!Number.isInteger(id) || id <= 0) {
    console.log("Please provide a valid ID");
    return;
}

    let task = tasks.find(task => task.id === id);

    if(!task){
        console.log("task does not exist");
        return
    }

    if(!description){
        console.log("please provide a new description")
        return;
    }

    task.description = description;
    task.lastUpdate = new Date().toISOString();

    saveTasks(tasks)

    console.log('task updated')
}

else if(command == "in-progress"){
    const tasks = loadTasks();
    const id = Number(argv[1]);

   if (!Number.isInteger(id) || id <= 0) {
    console.log("Please provide a valid ID");
    return;
}

    let task = tasks.find(task => task.id === id);

    if(!task){
        console.log("task does not exist");
        return
    }

    task.status = "in-progress";
    task.lastUpdate = new Date().toISOString();

    saveTasks(tasks)

    console.log('task updated')
}
else if(command == "done"){
    const tasks = loadTasks();
    const id = Number(argv[1]);

     if (!Number.isInteger(id) || id <= 0) {
    console.log("Please provide a valid ID");
    return;
}

    let task = tasks.find(task => task.id === id);

    if(!task){
        console.log("task does not exist");
        return
    }

    task.status = "done";
    task.lastUpdate = new Date().toISOString();

    saveTasks(tasks)

    console.log('task updated')
}
else if(command == "list" && argv[1] == "in-progress"){
    const tasks  = loadTasks();

    const filteredTask = tasks.filter(task => task.status === "in-progress");
    console.log(filteredTask)
}
else if(command == "list" && argv[1] == "done"){
const tasks  = loadTasks();

   const filteredTask = tasks.filter(task => task.status === "done");
    console.log(filteredTask)
}
else if(command == "list" && argv[1] == "todo"){
const tasks  = loadTasks();

    const filteredTask = tasks.filter(task => task.status === "todo");
    console.log(filteredTask)
}
else if(command == "list"){
    const tasks = loadTasks();
    console.log(tasks);

}
else {
    console.log('unknown command');
}
}

main()
