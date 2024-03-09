const {User} = require('../models');

const getUserByPk = async (id) => {
    try {
      const user = await User.findByPk(id); 
      console.log('USer', user);
 
      return user;
    } finally {}
}
const getUserByEmail = async (email) => {
  try {
    const user = await User.findOne({ where: { email } }); 
    console.log('USer', user);

    return user;
  } finally {}
}
module.exports = {
    getUserByPk, getUserByEmail
}