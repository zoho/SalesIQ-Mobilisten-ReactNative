import {useEffect, useState} from 'react';

/**
 * Tiny shared store for the department chosen in the Department picker screen.
 * The Zylker store passes it as the `departmentName` argument of `ZohoSalesIQ.Chat.start`.
 * With none (`null`), SalesIQ routes the chat by itself. The Core screen subscribes so its
 * "Department" row reflects the selection.
 */
let selectedDepartment: string | null = null;

type Listener = () => void;
const listeners = new Set<Listener>();
const notify = () => listeners.forEach(listener => listener());

export const getSelectedDepartment = (): string | null => selectedDepartment;

export const setSelectedDepartment = (name: string | null) => {
  selectedDepartment = name;
  notify();
};

/** Live-subscribes to the department chosen in the Department picker. */
export const useSelectedDepartment = (): string | null => {
  const [snapshot, setSnapshot] = useState(getSelectedDepartment);
  useEffect(() => {
    const listener = () => setSnapshot(getSelectedDepartment());
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);
  return snapshot;
};
