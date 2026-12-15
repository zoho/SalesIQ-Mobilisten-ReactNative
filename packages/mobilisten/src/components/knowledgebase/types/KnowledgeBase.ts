import { EmitterSubscription } from 'react-native';
import type { CallbackError } from '../../../types/ZSIQWrapperTypes';
import type {
  KnowledgeBaseListenerEvent,
  knowledgeBaseListeners,
} from './Listener';
import type {
  Resource,
  ResourceCategory,
  ResourceDepartment,
} from './Resource';

/** The type of Knowledge Base resource that a KnowledgeBase API works with. */
export enum ResourceType {
  /** The Articles resource type. */
  ARTICLES = 'RESOURCE_ARTICLES',
  /** The FAQs resource type. */
  FAQS = 'RESOURCE_FAQS',
}

/** The value that {@link ZSIQKnowledgeBaseTypes.KnowledgeBase.getResources} resolves with. */
export interface ResourcesResult {
  /** The page of resources, which are articles or FAQs, that the SDK returns. */
  resources: Resource[];
  /** `true` when there are more resources than the page limit that you requested. */
  moreDataAvailable: boolean;
}

export interface ZSIQKnowledgeBaseTypes {
  /** Provides the APIs for the Knowledge Base. With them, you can show or hide resources, get articles, FAQs, and their categories, open resources, and listen to resource events. */
  KnowledgeBase: {
    /**
     * Checks whether the given resource type is turned on in the portal.
     *
     * @param type - The type of the resource, which is `ResourceType.ARTICLES` or `ResourceType.FAQS`.
     * @param callback - Called with a boolean. `true` means that the resource type is turned on, and `false` means that it is turned off.
     * @returns
     */
    isEnabled: (
      type: (typeof ResourceType)[keyof typeof ResourceType],
      callback: (value: boolean) => void
    ) => void;
    /**
     * Shows or hides the resources in the Knowledge Base section of the SDK.
     *
     * @param type - The type of the resource, which is `ResourceType.ARTICLES` or `ResourceType.FAQS`.
     * @param shouldShow - `true` to show the resource type, or `false` to hide it. The default value is `true`.
     * @returns
     *
     * This API works only when **Articles** or **FAQs**, the type that you pass, is turned on in your brand settings. To check it in your SalesIQ dashboard, open **Settings**, select **Brands**, choose your brand, go to **Personalization**, then **Knowledge Base**, and select **Article**.
     */
    setVisibility: (
      type: (typeof ResourceType)[keyof typeof ResourceType],
      shouldShow: boolean
    ) => void;
    /**
     * Shows or hides the categories of the resources in the Knowledge Base section of the SDK.
     *
     * @param type - The type of the resource, which is `ResourceType.ARTICLES` or `ResourceType.FAQS`.
     * @param shouldCategorize - A boolean that controls the categories, as the following list describes.
     *
     * - `true` - Lists the categories. When the visitor selects a category, only the resources in that category are listed. This is the default value.
     *
     * - `false` - Hides the categories and lists all the resources.
     *
     * @returns
     */
    categorize: (
      type: (typeof ResourceType)[keyof typeof ResourceType],
      shouldCategorize: boolean
    ) => void;
    /**
     * Shows or hides the departments of the resources in the Knowledge Base section of the SDK.
     *
     * @param type - The type of the resource, which is `ResourceType.ARTICLES` or `ResourceType.FAQS`.
     *
     *
     * @param merge - A boolean that controls the departments, as the following list describes.
     * - `true` - Hides the departments and combines the resources from all departments.
     * - `false` - Lists the departments. When the visitor selects a department, only the resources of that department are listed.
     * @returns
     */
    combineDepartments: (
      type: (typeof ResourceType)[keyof typeof ResourceType],
      merge: boolean
    ) => void;
    /**
     * Sets how many recently viewed resources the SDK UI shows.
     *
     * @param limit - The maximum number of recently viewed resources to show. The default value is `5`.
     * @returns
     */
    setRecentlyViewedCount: (limit: number) => void;
    /**
     * Returns the resource departments of the brand. The array of `ResourceDepartment` objects has the resource departments from the brand settings.
     * To find them, open **Settings**, select **Brands**, choose your brand, and go to **Flow Controls**. Then see **Department responsible for chats** and **Use the resource of associated department**.
     * @param callback - `(Optional)` Called with the array of `ResourceDepartment` objects when the request completes.
     * @returns
     */
    getResourceDepartments: (
      callback: (
        error: CallbackError,
        departments: ResourceDepartment[]
      ) => void
    ) => void;
    /**
     * Opens a specific resource.
     * @param type - The type of the resource, which is `ResourceType.ARTICLES` or `ResourceType.FAQS`.
     * @param id - The ID of the resource.
     * @param callback - Called when the resource opens, or when it fails to open.
     *
     * @see
     *
     * Error codes:
     * - `18008`	The language code is not valid.
     * - `18009`	The language code is not supported.
     * - `500`	The SDK is not initialized.
     * - `600`	There is no network connection.
     * - `605`	The SDK is disabled.
     *
     * @returns
     */
    open: (
      type: (typeof ResourceType)[keyof typeof ResourceType],
      id: string,
      callback: (error: CallbackError, success: boolean) => void
    ) => void;
    /**
     * Returns the details of a resource. For an FAQ, `title` holds the question and `content` holds the answer.
     *
     * @param type - The type of the resource, which is `ResourceType.ARTICLES` or `ResourceType.FAQS`.
     * @param id - The ID of the resource.
     * @param callback - Called with the details of the resource.
     *
     * @see Error codes:
     * - `500` - The SDK is not initialized.
     * - `600` - There is no network connection.
     * - `605` - The SDK is disabled.
     *
     * @returns
     */
    getSingleResource: {
      (
        type: (typeof ResourceType)[keyof typeof ResourceType],
        id: string,
        callback: (error: CallbackError, resource: Resource) => void
      ): void;
      /**
       * Returns a promise that resolves with the details of the {@link Resource}. If the request fails, the promise rejects.
       * @param shouldFallbackToDefaultLanguage - Whether to get the resource in the default language
       * when it is not available in the current language. The default is `true`, which matches the native SDK.
       * This works only on Android. iOS ignores it.
       */
      (
        type: (typeof ResourceType)[keyof typeof ResourceType],
        id: string,
        shouldFallbackToDefaultLanguage: boolean
      ): Promise<Resource>;
    };
    /**
     * Returns a list of resources, which are articles or FAQs. To get a specific list, use the following parameters as filters.
     * For an FAQ, `title` holds the question and `content` holds the answer.
     * @param type - The type of the resource, which is `ResourceType.ARTICLES` or `ResourceType.FAQS`.
     * @param departmentId `(Optional)` - The ID of the department whose resources you want.
     * @param parentCategoryId `(Optional)` - The ID of the category whose resources you want.
     * @param page `(Optional)` - The page number. The default value is 1.
     * @param limit `(Optional)` - The number of resources on each page. The default and maximum value is 99.
     * @param searchKey `(Optional)` - A search keyword that filters the results further.
     * @param callback - Called with the resources.
     *
     * @property `moreDataAvailable` - A parameter of the callback. This boolean tells whether there are more resources than the page limit.
     *
     * @see
     * Error codes:
     * - `500` -	The SDK is not initialized.
     * - `600` -	There is no network connection.
     * - `605` -	The SDK is disabled.
     * @returns
     */
    getResources: {
      (
        type: (typeof ResourceType)[keyof typeof ResourceType],
        departmentId: string | null,
        parentCategoryId: string | null,
        page: number,
        limit: number,
        searchKey: string | null,
        callback: (
          error: CallbackError,
          resources: Resource[],
          moreDataAvailable: boolean
        ) => void
      ): void;
      /**
       * Returns a promise that resolves with `{ resources, moreDataAvailable }`. If the request fails, the promise rejects.
       * @param includeChildCategoryResources - Whether to include the resources of child categories
       * when you pass a parent category. The default is `false`.
       * This works only on Android. iOS ignores it.
       */
      (
        type: (typeof ResourceType)[keyof typeof ResourceType],
        departmentId: string | null,
        parentCategoryId: string | null,
        page: number,
        limit: number,
        searchKey: string | null,
        includeChildCategoryResources: boolean
      ): Promise<ResourcesResult>;
    };
    /**
     * Returns the categories of the resources, which are articles or FAQs. To get a specific list, use the following parameters as filters.
     * @param type - The type of the resource, which is `ResourceType.ARTICLES` or `ResourceType.FAQS`.
     * @param departmentId `(Optional)` - The ID of the department whose resource categories you want.
     * @param parentCategoryId `(Optional)` - The ID of a parent category, to get only its subcategories.
     * @param callback - Called with an error, if any, and the array of matching categories.
     * @returns
     */
    getCategories: (
      type: (typeof ResourceType)[keyof typeof ResourceType],
      departmentId: string | null,
      parentCategoryId: string | null,
      callback: (error: CallbackError, categories: ResourceCategory[]) => void
    ) => void;
    /**
     * Adds a listener for resource events, so that you can follow what the visitor does with resources. The actions include opening, closing, liking, and disliking a resource.
     * @param callback - Called with the resource event data each time a Knowledge Base event is triggered.
     * @returns
     */
    addListener: (
      callback: (callbackData: knowledgeBaseListeners) => void
    ) => EmitterSubscription;
    /** The {@link KnowledgeBaseListenerEvent} enum, which lists the resource events that {@link addListener} receives. */
    Event: typeof KnowledgeBaseListenerEvent;
  };
}
//# sourceMappingURL=KnowledgeBase.d.ts.map
