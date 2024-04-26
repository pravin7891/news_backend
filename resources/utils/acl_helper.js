const checkRole = (role) => {
    return authUser.roles.includes(role);
}  
const checkPermission = (permission) => {

    return authUser.userPermissions.includes(permission);
}
module.exports = {
    checkRole, checkPermission
}