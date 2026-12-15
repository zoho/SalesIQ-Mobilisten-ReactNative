// ─── SIQVisitorContact ────────────────────────────────────────────────────────

/**
 * Represents the phone number of a visitor, with an optional country calling code.
 * It works like `SIQVisitorContact` on iOS.
 */
export type SIQVisitorContact = {
  /** The country calling code, for example `"+1"` or `"+44"`. */
  code?: string;
  /** The phone number. */
  number?: string;
};

// ─── SIQVisitorLocation ───────────────────────────────────────────────────────

/**
 * Represents the geographic location of a visitor.
 * It works like `SIQVisitorLocation` on iOS.
 *
 * The latitude must be in the range `[-90, 90]`, and the longitude in `[-180, 180]`.
 * If either value is out of range, the SDK ignores both.
 */
export type SIQVisitorLocation = {
  /** The ISO 3166-1 alpha-2 country code, for example `"US"`. */
  countryCode?: string;
  /** The latitude of the location. */
  latitude?: number;
  /** The longitude of the location. */
  longitude?: number;
  /** The name of the city. */
  city?: string;
  /** The postal code or ZIP code. */
  zipCode?: string;
  /** The name of the state or province. */
  state?: string;
  /** The name of the country. */
  country?: string;
};

// ─── SIQSalutation ────────────────────────────────────────────────────────────

/**
 * The salutation or title of a visitor. Set it on the `salutation` field of a {@link SalesIQVisitorProfile}.
 */
export enum SIQSalutation {
  /** The "Mr" salutation. */
  Mr = 'mr',
  /** The "Ms" salutation. */
  Ms = 'ms',
  /** The "Mrs" salutation. */
  Mrs = 'mrs',
  /** The "Dr" salutation. */
  Dr = 'dr',
  /** The "Prof" salutation. */
  Prof = 'prof',
  /** No salutation. */
  None = 'none',
}

// ─── SalesIQVisitorProfile ────────────────────────────────────────────────────

/**
 * A profile that updates the information of a visitor in SalesIQ.
 * It works like `SalesIQVisitorProfile` on iOS.
 *
 * @example
 * ```ts
 * ZohoSalesIQ.Visitor.updateProfile({
 *   firstName: 'Jane',
 *   lastName: 'Doe',
 *   emailID: 'jane@example.com',
 *   phone: { code: '+1', number: '5550001234' },
 *   location: { countryCode: 'US', city: 'San Francisco' },
 *   customInfo: { plan: 'premium' },
 * });
 * ```
 */
export type SalesIQVisitorProfile = {
  /** The salutation or title of the visitor. */
  salutation?: SIQSalutation;
  /** The first name of the visitor. */
  firstName?: string;
  /** The last name of the visitor. */
  lastName?: string;
  /** The email address of the visitor. */
  emailID?: string;
  /** A unique ID for the visitor. */
  userID?: string;
  /** The phone number of the visitor. */
  phone?: SIQVisitorContact;
  /** The geographic location of the visitor. */
  location?: SIQVisitorLocation;
  /** More key-value pairs to add to the visitor profile. */
  customInfo?: Record<string, string>;
};

// ─── ZSIQVisitorTypes interface ───────────────────────────────────────────────

export interface ZSIQVisitorTypes {
  /** Provides the APIs that manage the current visitor. With them, you can update the profile of the visitor and perform custom actions. */
  Visitor: {
    /**
     * Updates the profile of the visitor in SalesIQ.
     *
     * It works like `ZohoSalesIQ.Visitor.updateProfile(_ user: SalesIQVisitorProfile)` on iOS.
     *
     * @param profile - The visitor profile data to update.
     *
     * @example
     * ```ts
     * ZohoSalesIQ.Visitor.updateProfile({
     *   firstName: 'Jane',
     *   lastName: 'Doe',
     *   emailID: 'jane@example.com',
     *   userID: 'user_123',
     *   phone: { code: '+1', number: '5550001234' },
     *   customInfo: { plan: 'premium' },
     *   location: { countryCode: 'US', city: 'San Francisco', latitude: 37.77, longitude: -122.41 },
     * });
     * ```
     *
     * @returns A promise that resolves when the profile is updated.
     */
    updateProfile: (profile: SalesIQVisitorProfile) => Promise<void>;

    /**
     * Performs a custom action for the visitor.
     *
     * @param actionName - The name of the custom action to perform.
     * @returns A promise that resolves when the custom action is performed.
     */
    performCustomAction: (actionName: string) => Promise<void>;
  };
}
