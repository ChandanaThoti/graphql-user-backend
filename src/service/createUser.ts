import { users } from "../userData";

const createUser=(id:number,name:string,email:string,contact:string)=>{
    const newUser = { id, name, email, contact };
    users.push(newUser);
    return newUser;
}

export default createUser;