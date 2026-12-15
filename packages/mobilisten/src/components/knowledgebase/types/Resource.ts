/**
 * A Knowledge Base resource that the SDK returns. It is a {@link ResourceArticle} or a
 * {@link ResourceFAQ}, like the native Android `Resource` sealed class. Check its `type` to find out
 * which one it is, and to read the fields that only that type has.
 */
export type Resource = ResourceArticle | ResourceFAQ;

/** The fields that every Knowledge Base resource has, which are an article or an FAQ. */
interface ResourceBase {
  /** The unique ID of the resource. */
  id: string;
  /** The category that the resource belongs to, if any. */
  category?: ResourceCategoryReference;
  /** The ID of the department that the resource belongs to. */
  departmentId?: string;
  /** The language that the resource is written in. */
  language?: ResourceLanguage;
  /** The person who created the resource. */
  creator?: ResourceUser;
  /** The person who last changed the resource. */
  modifier?: ResourceUser;
  /** When the resource was created, in milliseconds since the Unix epoch. */
  createdTime?: number;
  /** When the resource last changed, in milliseconds since the Unix epoch. */
  modifiedTime?: number;
  /** The public web address of the resource, if it is published. */
  publicUrl?: string;
  /** How visitors have used the resource, such as views and likes. */
  stats?: ResourceStats;
  /** The rating that the current visitor gave the resource, if any. */
  ratedType?: ResourceAction;
  /** The title of the resource. */
  title?: string;
}

/** A Knowledge Base article. */
export interface ResourceArticle extends ResourceBase {
  /** Always `ARTICLE`. */
  type: 'ARTICLE';
  /** The body of the article. */
  content?: string;
}

/** A Knowledge Base FAQ. Its `title` is the `defaultQuestion`. */
export interface ResourceFAQ extends ResourceBase {
  /** Always `FAQ`. */
  type: 'FAQ';
  /** The main wording of the question. */
  defaultQuestion?: string;
  /** Other ways of asking the same question. This works only on Android. */
  questions?: string[];
  /** The answer to the question. */
  answer?: string;
}

/** The category that a {@link Resource} belongs to. */
export interface ResourceCategoryReference {
  /** The unique ID of the category. */
  id?: string;
  /** The name of the category. */
  name?: string;
}

/** The language that a {@link Resource} is written in. */
export interface ResourceLanguage {
  /** The language code, such as "en". */
  code?: string;
  /** The unique ID of the language. */
  id?: string;
}

/** A person linked to a {@link Resource}, such as the one who created it or last changed it. */
export interface ResourceUser {
  /** The person's display name. */
  displayName?: string;
  /** The person's email address. */
  email?: string;
  /** The person's unique ID. */
  id: string;
  /** The web address of the person's profile picture. */
  imageUrl?: string;
  /** The person's name. */
  name?: string;
}

/** How visitors have used a {@link Resource}. */
export interface ResourceStats {
  /** The number of dislikes, or `-1` if it is not available. */
  disliked: number;
  /** The number of likes, or `-1` if it is not available. */
  liked: number;
  /** The number of times the resource was used, or `-1` if it is not available. */
  used: number;
  /** The number of views, or `-1` if it is not available. */
  viewed: number;
}

/** The rating that a visitor gave a {@link Resource}: `liked` or `disliked`. */
export type ResourceAction = 'liked' | 'disliked';

/** A category of Knowledge Base resources, which are articles or FAQs. */
export interface ResourceCategory {
  /** The unique ID of the category. */
  id: string;
  /** The number of resources in the category, or `-1` if it is not available. */
  count: number;
  /** When a resource in the category last changed, in milliseconds since the Unix epoch. */
  resourceModifiedTime?: number;
  /** The number of child categories, or `-1` if it is not available. */
  childrenCount: number;
  /** The ID of the department that the category belongs to. */
  departmentId?: string;
  /** The display order of the category, or `-1` if it is not available. */
  order: number;
  /** The ID of the parent category, if the category has one. */
  parentCategoryId?: string;
  /** The name of the category. */
  name?: string;
}

/** A department that has Knowledge Base resources. */
export interface ResourceDepartment {
  /** The unique ID of the department. */
  id: string;
  /** The name of the department. */
  name: string;
}
