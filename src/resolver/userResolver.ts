import createUser from "../service/createUser";
import getUser from "../service/getUser";

const resolvers = {
  getUser: (args:{id:number,name?:string,email?:string,contact?:string}) => getUser(args.id),
  createUser: (args:{id:number,name:string,email:string,contact:string}) => {
    const { id, name, email, contact } = args;
    return createUser(id, name, email, contact);
  }
};

export default resolvers;
