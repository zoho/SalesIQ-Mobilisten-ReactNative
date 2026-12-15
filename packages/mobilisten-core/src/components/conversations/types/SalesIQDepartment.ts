import { CommunicationMode } from '../../core/enums/salesiq_core_enums';

/* ----------  Department  ---------- */
/**
 * The fields that every kind of {@link SalesIQDepartment} has.
 */
interface SalesIQDepartmentBase {
  /** Whether the department has operators who are available to attend conversations now. */
  available?: boolean;
  /** The modes of communication that the department supports, which are chat, call, or both. */
  communicationMode: CommunicationMode;
}

/**
 * A department that a chat or call can be routed to.
 *
 * To identify the department, provide at least one of `id` or `name`. The
 * other one is optional.
 */
export type SalesIQDepartment =
  | (SalesIQDepartmentBase & {
      /** The unique ID of the department. */
      id: string;
      /** The display name of the department. */
      name?: string;
    })
  | (SalesIQDepartmentBase & {
      /** The display name of the department. */
      name: string;
      /** The unique ID of the department. */
      id?: string;
    });
