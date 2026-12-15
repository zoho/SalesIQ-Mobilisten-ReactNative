/**
 * Represents a visitor and the tracking information that SalesIQ has collected about them,
 * such as their location, device, and visit history.
 */
export interface SalesIQVisitor {
  /** The name of the visitor. */
  name?: string;
  /** The email address of the visitor. */
  email?: string;
  /** The phone number of the visitor. */
  phone?: string;
  /** The total number of chats that the visitor has started. */
  numberOfChats?: string;
  /** The city of the visitor, found from their IP address. */
  city?: string;
  /** The state or province of the visitor, found from their IP address. */
  state?: string;
  /** The region of the visitor, found from their IP address. */
  region?: string;
  /** The ISO country code of the visitor, found from their IP address. */
  countryCode?: string;
  /** The IP address of the visitor. */
  ip?: string;
  /** The time of the first visit of the visitor. */
  firstVisitTime?: string;
  /** The time of the latest visit of the visitor. */
  lastVisitTime?: string;
  /** The operating system of the device of the visitor. */
  os?: string;
  /** The browser that the visitor uses. */
  browser?: string;
  /** The total time that the visitor has spent in all visits. */
  totalTimeSpent?: string;
  /** The total number of visits of the visitor. */
  numberOfVisits?: string;
  /** The number of different days on which the visitor has visited. */
  noOfDaysVisited?: string;
  /** The search engine that sent the visitor, if there is one. */
  searchEngine?: string;
  /** The search query that the visitor used to reach the site, if there is one. */
  searchQuery?: string;
}
