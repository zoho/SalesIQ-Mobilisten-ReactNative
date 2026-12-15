import { CommunicationMode } from '../core/enums/salesiq_core_enums';
import { SalesIQDepartment } from './types/SalesIQDepartment';

/**
 * Returns the departments in a list that support **chat**, which means that their `communicationMode` is `CHAT` or
 * `CHAT_AND_CALL`. It is safe to pass null or undefined, which returns `[]`.
 *
 * It works like the `List<SIQDepartment>.chatDepartments()` extension of the Android SDK
 * (com.zoho.livechat.android.modules.extensions.SIQDepartmentExtensions). Call it on the result of
 * `Conversation.getDepartments()` to show only the departments that support chat.
 */
export function chatDepartments(
  departments: SalesIQDepartment[] | null | undefined
): SalesIQDepartment[] {
  if (!departments) {
    return [];
  }
  return departments.filter(
    (department) =>
      department.communicationMode === CommunicationMode.CHAT ||
      department.communicationMode === CommunicationMode.CHAT_AND_CALL
  );
}

/**
 * Returns the departments in a list that support **calls**, which means that their `communicationMode` is `CALL` or
 * `CHAT_AND_CALL`. It is safe to pass null or undefined, which returns `[]`.
 *
 * It works like the `List<SIQDepartment>.callDepartments()` extension of the Android SDK.
 * `CHAT_AND_CALL` departments appear both in this list and in the {@link chatDepartments} list.
 */
export function callDepartments(
  departments: SalesIQDepartment[] | null | undefined
): SalesIQDepartment[] {
  if (!departments) {
    return [];
  }
  return departments.filter(
    (department) =>
      department.communicationMode === CommunicationMode.CALL ||
      department.communicationMode === CommunicationMode.CHAT_AND_CALL
  );
}
