const {User} = require('../models');

const getUserByPk = async (id) => {
    try {
      const user = await User.findByPk(id); 
      return user;
    } finally {}
}
const getUserByEmail = async (email) => {
  try {
    const user = await User.findOne({ 
      attributes: ['email', 'password', 'isActive', 'isEmailVerified'],
      where: { email } }); 
    return user;
  } finally {}
}
module.exports = {
    getUserByPk, getUserByEmail
}