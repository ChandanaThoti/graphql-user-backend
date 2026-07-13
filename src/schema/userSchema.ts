import { buildSchema } from "graphql";

var schema=buildSchema(`
    type User{
    id:Int
    name:String
    email:String
    contact:String
}
    type Query{
    getUser(id:Int):User
    } 
    type Mutation{
    createUser(id:Int,name:String,email:String,contact:String):User
    }
    `)

export default schema;