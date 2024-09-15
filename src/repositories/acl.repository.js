import db from "#models";
const { Role, Permission, RolesPermissions } = await db;
import { Op } from "sequelize";
import isEmpty from "../validations/isEmpty.js";
import { getUserByPk, getUserACLPermissions } from "./users.repository.js";
import { includesAny } from "#utils";

export const getRole = async (id) => {
  try {
    const report = await Role.findByPk(id);
    return report;
  } finally {
  }
};

export const getRoleByName = async (name) => {
  try {
    const role = await Role.findOne({
      where: { name },
    });
    return role;
  } finally {
  }
};
export const getPermissionByName = async (name) => {
  try {
    const perm = await Permission.findOne({
      where: { name },
    });
    return perm;
  } finally {
  }
};
export const getAllRoles = async (
  page = 1,
  perPage = 15,
  sortOn = "createdAt",
  sortBy = "DESC"
) => {
  try {
    const where = {};

    const offset = (page - 1) * perPage;
    const options = {
      include: [{ model: Permission, as: "permissions", attributes: ["name"] }],
      order: [[sortOn, sortBy.toUpperCase()]],
    };
    const resultCount = await Role.count({
      where,
    });
    options.where = where;
    const reports = await Role.findAll(options);

    return { list: reports, totalCount: resultCount };
  } finally {
  }
};

export const createRole = async (data) => {
  try {
    return await Role.create(data);
  } finally {
  }
};

export const bulkDeleteByIds = async (ids = [], resource = "") => {
  try {
    if (resource == "role") {
      return await Role.destroy({
        where: {
          id: {
            [Op.in]: ids,
          },
        },
      });
    } else if (resource == "permission") {
      return await Permission.destroy({
        where: {
          id: {
            [Op.in]: ids,
          },
        },
      });
    }
    return false;
  } finally {
  }
};
// Permissions
export const getAllPermissions = async (
  page = 1,
  perPage = 15,
  sortOn = "createdAt",
  sortBy = "DESC"
) => {
  try {
    const where = {};

    const offset = (page - 1) * perPage;
    const options = {
      order: [[sortOn, sortBy.toUpperCase()]],
    };
    const resultCount = await Permission.count({
      where,
    });
    options.where = where;
    const reports = await Permission.findAll(options);
    return { list: reports, totalCount: resultCount };
  } finally {
  }
};

export const createPermission = async (data) => {
  try {
    return await Permission.create(data);
  } finally {
  }
};

export const assignPermissionsToRole = async (roleId, permissions = []) => {
  try {
    const role = await getRole(roleId);
    // permissions.forEach(async (p) => {
    await role.setPermissions([]);
    // await RolesPermissions.create({
    //   roleId, permissionId: p
    // });
    await role.addPermissions(permissions);
    // })
  } finally {
  }
};
/**
 *
 * @param {*} userId
 * @param {*} roles
 *
 */
export const assignRolesToUser = async (userId, roles = []) => {
  try {
    if (userId == 1) {
      // if user is admin, dont updates roles
      return true;
    }
    const user = await getUserByPk(userId);
    await user.setRoles([]);
    await user.addRoles(roles);
    return true;
  } finally {
  }
};

/**
 *
 * @param {*} userId
 * @param {*} role
 *
 */
export const checkRole = async (userId, role) => {
  try {
    const user = await getUserACLPermissions(userId);
    const roles = user.roles.map((r) => r.name);
    return roles.includes(role);
  } finally {
  }
};
export const checkPermission = async (userId, permission) => {
  try {
    const user = await getUserACLPermissions(userId);
    let perms = [];
    const roles = user.roles.map((r) => r.name.toLowerCase());
    if (includesAny(roles, ['admin'])) {
      console.log(
        "I AM THE ADMIN, stil you want to check for permissions.. OH GOD"
      );
      return true;
    }
    user.roles.forEach((role) => {
      perms = [...perms, ...role.permissions];
    });
    const permsNames = perms.map((p) => p.name);
    return permsNames.includes(permission);
  } finally {
  }
};
