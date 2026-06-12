import { Role } from "../types/role";

export function requireRole(...roles: Role[]) {

  return (req: any, res: any, next: any) => {
    const userRole = req.session.userRole;

    if (userRole && roles.includes(userRole)) {
      return next(); 
    } 

    req.session.flash = { error: "Acesso negado. Permissão insuficiente." };
    
    res.statusCode = 403;
    return res.render("erro", {
      titulo: "Acesso Negado",
      mensagem: "Você não tem permissão.",
      statusCode: 403
    });
  };
}