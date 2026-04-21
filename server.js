const grpc = require("@grpc/grpc-js")
const protoLoader = require("@grpc/proto-loader")
const packageDefinition = protoLoader.loadSync("todo.proto",{})
const grpcObject = grpc.loadPackageDefinition(packageDefinition)
const todoPackage = grpcObject.todoPackage

const server = new grpc.Server()
server.bindAsync("0.0.0.0:4000",grpc.ServerCredentials.createInsecure(),(err, port) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("Server running on port", port);
  }
);

server.addService(todoPackage.Todo.service,{
    "createTodo" : createTodo,
    "readTodos" : readTodos,
    "readTodoStream" : readTodoStream,
})


const todos = []
function createTodo(call,callback){
    const todo = {
        id: todos.length + 1,
        text: call.request.text
    };
    todos.push(todo);
    callback(null, todo);
}

function readTodos(call,callback){
    callback(null, {"todos": todos});
}

function readTodoStream(call,callback){
    todos.forEach(todo => {call.write(todo)});
    call.end();
}