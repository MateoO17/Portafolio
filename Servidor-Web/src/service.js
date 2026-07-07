const data = require("./MOCK_DATA.json");
module.exports = {
  getUsers: () => data,
  createUser: (dataUser) => {
    let NewUser = { id: data.length + 1, ...dataUser };
    data.push(NewUser);
    return NewUser;
  },

  UpdateUser: (id, dataUser) => {
    let NewUser = { id: id, ...dataUser };
    data.push(NewUser);
    return NewUser;
  },

  FindUser: (id) => data.find((user) => user.id == id),

  DeleteUser: (id) => data.filter((user) => user.id != id),
};
