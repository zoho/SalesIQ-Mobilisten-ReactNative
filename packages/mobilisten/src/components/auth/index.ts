import { SalesIQAuth } from './SalesIQAuth';

/**
 * A registered (identified) visitor authenticated to SalesIQ by their unique user id.
 */
export class SalesIQUser extends SalesIQAuth {
  /** Discriminator identifying this auth type as a registered visitor. */
  type: string = 'registered_visitor';
  /** The unique identifier of the registered visitor. */
  userId: string;

  constructor(userId: string) {
    super();
    this.userId = userId;
  }
}

/**
 * An anonymous (guest) visitor authenticated to SalesIQ without a user id.
 */
export class SalesIQGuestUser extends SalesIQAuth {
  /** Discriminator identifying this auth type as a guest visitor. */
  type: string = 'guest';
}
