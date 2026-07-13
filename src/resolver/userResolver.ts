import createUser from "../service/createUser";
import getUser from "../service/getUser";

const resolvers = {
  getUser: (args:any) => getUser(args.id),
  createUser: (args:any) => {
    const { id, name, email, contact } = args;
    return createUser(id, name, email, contact);
  }
};

export default resolvers;
