const grpc = require("@grpc/grpc-js")
const protoLoader = require("@grpc/proto-loader")
const packageDefinition = protoLoader.loadSync("todo.proto",{})
const grpcObject = grpc.loadPackageDefinition(packageDefinition)
const todoPackage = grpcObject.todoPackage

const client = new todoPackage.Todo("localhost:4000", grpc.credentials.createInsecure())

client.createTodo({"id":-1,"text":"Learn gRPC"},(err, response) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("CreateTodo Response:", JSON.stringify(response));
})

client.readTodos({},(err, response) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("ReadTodos Response:", JSON.stringify(response));
})

const call = client.readTodoStream({})
call.on("data", (todo) => {
    console.log("ReadTodoStream Response:", JSON.stringify(todo));
})
call.on("error", (err) => {
    console.error(err);
})
call.on("end", () => {
    console.log("Stream ended");
})