import {useEffect, useState} from 'react';
import {ZohoSalesIQ} from '@react-native-zohosalesiq/mobilisten';

/**
 * Tiny shared store for the Knowledge Base resource type picked on the Knowledge Base screen:
 * `Resource.ARTICLES` or `Resource.FAQS`. The Resources and Resource detail screens read it, so they
 * fetch and open the same type.
 */
export type KnowledgeBaseResourceType =
  (typeof ZohoSalesIQ.Resource)[keyof typeof ZohoSalesIQ.Resource];

let selectedResourceType: KnowledgeBaseResourceType =
  ZohoSalesIQ.Resource.ARTICLES;

type Listener = () => void;
const listeners = new Set<Listener>();
const notify = () => listeners.forEach(listener => listener());

export const getKnowledgeBaseResourceType = (): KnowledgeBaseResourceType =>
  selectedResourceType;

export const setKnowledgeBaseResourceType = (
  type: KnowledgeBaseResourceType,
) => {
  selectedResourceType = type;
  notify();
};

/** Live-subscribes to the resource type picked on the Knowledge Base screen. */
export const useKnowledgeBaseResourceType = (): KnowledgeBaseResourceType => {
  const [snapshot, setSnapshot] = useState(getKnowledgeBaseResourceType);
  useEffect(() => {
    const listener = () => setSnapshot(getKnowledgeBaseResourceType());
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);
  return snapshot;
};
