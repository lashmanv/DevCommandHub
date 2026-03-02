/**
 * @deprecated Use lib/dataService.ts for data access. Kept for compatibility.
 */
import {
  fetchCommands,
  getCommandsByTool,
  getCategoriesForTool,
  getCommandById,
  getCommandsByCategory,
} from "./dataService";

export { getCommandsByTool, getCategoriesForTool, getCommandById, getCommandsByCategory };

export async function getCommands() {
  return fetchCommands();
}
