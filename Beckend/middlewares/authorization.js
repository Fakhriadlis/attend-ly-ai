

const Authorization = (roles = []) => {
  
  const allowedRoles = Array.isArray(roles) ? roles : [roles];


  return (req, res, next) => {
    try {
   
      if (!req.user) {
        throw { name: 'Unauthenticated', message: 'Silakan login terlebih dahulu.' };
      }


      const userRole = req.user.role ? req.user.role.toLowerCase() : '';
      const isAllowed = allowedRoles.some(r => r.toLowerCase() === userRole);

      if (!isAllowed) {
        throw { name: 'Forbidden', message: 'Anda tidak memiliki akses ke fitur ini.' };
      }

      next(); 
    } catch (error) {
      next(error);
    }
  };
};

module.exports = Authorization;