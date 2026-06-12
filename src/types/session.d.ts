// ============================================================
// 🎯 TODO 1: Tipar a session
// ============================================================
// import "express-session";
//
// declare module "express-session" {
//   interface SessionData {
//     userId: number;
//     userName: string;
//     flash: string | null;
//   }
// }
// ============================================================

import * as session from "express-session";
import { Role } from "../types/roles";

declare module "express-session" {

interface SessionData {
userId?: number;
userRole?:Role;
userName: string;
flash: any;
    }
}