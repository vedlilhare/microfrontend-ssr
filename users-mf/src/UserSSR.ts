import { getUsers } from "./store";

export async function loadUsers() {
  return getUsers();
}
