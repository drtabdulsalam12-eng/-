export type UserRole =
  | "guest"
  | "reader"
  | "author"
  | "publisher_owner"
  | "publisher_employee"
  | "platform_admin"
  | "platform_owner";

export type EmployeePermission =
  | "UPDATE_BOOK_AVAILABILITY"
  | "CONFIRM_BOOK_STOCK"
  | "VIEW_PICKUP_TASKS"
  | "VERIFY_ORDER_PICKUP"
  | "MARK_ORDER_COLLECTED";

export interface SessionUser {
  id: string;
  name: string;
  role: UserRole;
  publisherId?: string;
  permissions?: EmployeePermission[];
}

export function canAccessRole(userRole: UserRole | undefined, allowed: UserRole[]): boolean {
  if (!userRole) return allowed.includes("guest");
  return allowed.includes(userRole);
}

export function hasEmployeePermission(user: SessionUser | null, perm: EmployeePermission): boolean {
  if (!user) return false;
  if (user.role === "publisher_owner") return true;
  if (user.role !== "publisher_employee") return false;
  return Boolean(user.permissions?.includes(perm));
}
