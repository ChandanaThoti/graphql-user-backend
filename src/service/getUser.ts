import { users } from "../userData";

const getUser=(id:number)=>{
    return users.find(user=>user.id===id);
}

export default getUser;