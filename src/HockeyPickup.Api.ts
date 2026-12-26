/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export enum TeamAssignment {
  TBD = "TBD",
  Light = "Light",
  Dark = "Dark",
}

export enum ShootPreference {
  TBD = "TBD",
  Left = "Left",
  Right = "Right",
}

export enum PositionPreference {
  TBD = "TBD",
  Forward = "Forward",
  Defense = "Defense",
  Goalie = "Goalie",
}

export enum PlayerStatus {
  /** Player no longer in the roster */
  NotPlaying = "NotPlaying",
  /** Regular player in the roster */
  Regular = "Regular",
  /** Substitute player in the roster */
  Substitute = "Substitute",
  /** Player in the queue */
  InQueue = "InQueue",
}

export enum PaymentMethodType {
  Unknown = "Unknown",
  PayPal = "PayPal",
  Venmo = "Venmo",
  CashApp = "CashApp",
  Zelle = "Zelle",
  Bitcoin = "Bitcoin",
}

export enum NotificationPreference {
  None = "None",
  All = "All",
  OnlyMyBuySell = "OnlyMyBuySell",
}

export enum LotteryEntrantStatus {
  /** Entrant is entered and awaiting the draw */
  Entered = "Entered",
  /** Entrant withdrew before the draw */
  Withdrawn = "Withdrawn",
  /** Entrant is claimed by an in-progress draw */
  Drawing = "Drawing",
  /** Entrant was drawn and their buy processed */
  Drawn = "Drawn",
  /** Entrant was drawn but their buy failed */
  Failed = "Failed",
}

export enum LotteryClass {
  /** Preferred Plus tier lottery */
  PreferredPlus = "PreferredPlus",
  /** Preferred tier lottery */
  Preferred = "Preferred",
  /** Standard tier lottery */
  Standard = "Standard",
}

export enum BuyActionState {
  /** User cannot buy or enter a lottery for this session */
  NotEligible = "NotEligible",
  /** The user's buy/entry window has not opened yet */
  WindowNotOpen = "WindowNotOpen",
  /** The user may enter the applicable lottery */
  EnterLottery = "EnterLottery",
  /** The user is already entered in the applicable lottery */
  InLottery = "InLottery",
  /** The user may buy a spot directly */
  BuyNow = "BuyNow",
}

export interface ActivityLogResponse {
  /**
   * Unique identifier for the activity log
   * @format int32
   */
  ActivityLogId: number;
  /**
   * User Id associated with the activity
   * @maxLength 128
   */
  UserId?: null | string;
  /** First name of the user associated with the activity (null for system actions) */
  FirstName?: null | string;
  /** Last name of the user associated with the activity (null for system actions) */
  LastName?: null | string;
  /**
   * Date and time of the activity
   * @format date-time
   */
  CreateDateTime: string;
  /** Description of the activity */
  Activity?: null | string;
  /** User details */
  User?: null | UserDetailedResponse;
}

export interface AddRegularRequest {
  /**
   * Regular set identifier
   * @format int32
   * @min 1
   * @max 2147483647
   */
  RegularSetId: number;
  /**
   * User identifier
   * @minLength 1
   * @maxLength 128
   */
  UserId: string;
  /** Team assignment (1 for Light, 2 for Dark) */
  TeamAssignment: TeamAssignment;
  /** Position preference (0 for TBD, 1 for Forward, 2 for Defense, 3 for Goalie) */
  PositionPreference: PositionPreference;
}

export interface AddRosterPlayerRequest {
  /**
   * Session identifier
   * @format int32
   * @min 1
   * @max 2147483647
   */
  SessionId: number;
  /**
   * User identifier
   * @minLength 1
   * @maxLength 128
   */
  UserId: string;
  /** Position (0 for TBD, 1 for Forward, 2 for Defense, 3 for Goalie) */
  Position: PositionPreference;
  /** Team assignment (1 for Light, 2 for Dark); ignored and stored as TBD for a Goalie */
  TeamAssignment: TeamAssignment;
}

export interface AdminPhotoDeleteRequest {
  /**
   * User identifier whose photo should be deleted
   * @minLength 1
   * @maxLength 128
   */
  UserId: string;
}

export interface AdminUserUpdateRequest {
  /**
   * Id of the user to update
   * @minLength 1
   * @maxLength 128
   */
  UserId: string;
  /** Whether the user account is active */
  Active?: null | boolean;
  /** Whether the user has preferred status */
  Preferred?: null | boolean;
  /** Whether the user has preferred plus status */
  PreferredPlus?: null | boolean;
  /** Whether the user has Locker Room 13 access */
  LockerRoom13?: null | boolean;
  /**
   * User's rating
   * @format double
   * @min 0
   * @max 10
   */
  Rating?: null | number;
  /**
   * User's first name
   * @maxLength 256
   */
  FirstName?: null | string;
  /**
   * User's last name
   * @maxLength 256
   */
  LastName?: null | string;
  /**
   * Emergency contact name
   * @maxLength 256
   */
  EmergencyName?: null | string;
  /**
   * Emergency contact phone number
   * @maxLength 20
   */
  EmergencyPhone?: null | string;
  /**
   * Jersey Number
   * @format int32
   * @min 0
   * @max 98
   */
  JerseyNumber: number;
  /** User's notification preference setting */
  NotificationPreference?: null | NotificationPreference;
  /** User's position preference setting */
  PositionPreference?: null | PositionPreference;
  /** User's shoot preference setting */
  Shoots?: null | ShootPreference;
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfBoolean {
  /** Response data payload of type T */
  Data?: boolean;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfBuySellResponse {
  /** Response data payload of type T */
  Data?: null | BuySellResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfBuySellStatusResponse {
  /** Response data payload of type T */
  Data?: null | BuySellStatusResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfIEnumerableOfBuySellResponse {
  /** Response data payload of type T */
  Data?: null | BuySellResponse[];
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfIEnumerableOfUserPaymentMethodResponse {
  /** Response data payload of type T */
  Data?: null | UserPaymentMethodResponse[];
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfImpersonationResponse {
  /** Response data payload of type T */
  Data?: null | ImpersonationResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfImpersonationStatusResponse {
  /** Response data payload of type T */
  Data?: null | ImpersonationStatusResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfInteger {
  /**
   * Response data payload of type T
   * @format int32
   */
  Data?: number;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfLoginResponse {
  /** Response data payload of type T */
  Data?: null | LoginResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfPhotoResponse {
  /** Response data payload of type T */
  Data?: null | PhotoResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfRegisterResponse {
  /** Response data payload of type T */
  Data?: null | RegisterResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfRegularSetDetailedResponse {
  /** Response data payload of type T */
  Data?: null | RegularSetDetailedResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfRevertImpersonationResponse {
  /** Response data payload of type T */
  Data?: null | RevertImpersonationResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfSessionDetailedResponse {
  /** Response data payload of type T */
  Data?: null | SessionDetailedResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfString {
  /** Response data payload of type T */
  Data?: null | string;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper with typed data payload */
export interface ApiDataResponseOfUserPaymentMethodResponse {
  /** Response data payload of type T */
  Data?: null | UserPaymentMethodResponse;
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

/** Generic API response wrapper */
export interface ApiResponse {
  /** Indicates if the operation was successful */
  Success: boolean;
  /**
   * Optional message providing additional context about the operation
   * @maxLength 500
   */
  Message?: null | string;
  /** List of error details if operation was not successful */
  Errors: ErrorDetail[];
}

export interface BuyingQueueItem {
  /**
   * Unique identifier for the buy/sell transaction
   * @format int32
   */
  BuySellId: number;
  /**
   * Session identifier
   * @format int32
   */
  SessionId: number;
  /**
   * User Id of the buyer
   * @maxLength 128
   */
  BuyerUserId?: null | string;
  /**
   * User Id of the seller
   * @maxLength 128
   */
  SellerUserId?: null | string;
  /**
   * Name of the buyer
   * @maxLength 512
   */
  BuyerName?: null | string;
  /**
   * Name of the seller
   * @maxLength 512
   */
  SellerName?: null | string;
  /** Team assignment (1 for Light, 2 for Dark) */
  TeamAssignment: TeamAssignment;
  /**
   * Current status of the transaction
   * @minLength 1
   * @maxLength 50
   */
  TransactionStatus: string;
  /**
   * Position in the buying queue
   * @minLength 1
   * @maxLength 50
   */
  QueueStatus: string;
  /** Indicates if payment has been sent */
  PaymentSent: boolean;
  /** Indicates if payment has been received */
  PaymentReceived: boolean;
  /**
   * Note from the buyer
   * @maxLength 4000
   */
  BuyerNote?: null | string;
  /**
   * Note from the seller
   * @maxLength 4000
   */
  SellerNote?: null | string;
  /** Indicates if the seller note has been flagged */
  SellerNoteFlagged?: boolean;
  /** Indicates if the buyer note has been flagged */
  BuyerNoteFlagged?: boolean;
  /** Buyer details */
  Buyer?: null | UserDetailedResponse;
  /** Seller details */
  Seller?: null | UserDetailedResponse;
}

export interface BuyRequest {
  /**
   * Session identifier
   * @format int32
   */
  SessionId: number;
  /**
   * Buyer's note for the BuySell
   * @maxLength 4000
   */
  Note?: null | string;
}

export interface BuySellResponse {
  /**
   * Unique identifier for the BuySell
   * @format int32
   */
  BuySellId: number;
  /**
   * Unique identifier for the session
   * @format int32
   */
  SessionId: number;
  /**
   * Date and time when the session is scheduled
   * @format date-time
   */
  SessionDate: string;
  /**
   * User Id of the buyer
   * @maxLength 128
   */
  BuyerUserId?: null | string;
  /**
   * User Id of the seller
   * @maxLength 128
   */
  SellerUserId?: null | string;
  /** Note from the seller */
  SellerNote?: null | string;
  /** Note from the buyer */
  BuyerNote?: null | string;
  /** Indicates if payment has been sent */
  PaymentSent: boolean;
  /** Indicates if payment has been received */
  PaymentReceived: boolean;
  /**
   * Date and time of transaction creation
   * @format date-time
   */
  CreateDateTime: string;
  /**
   * Date and time of last update
   * @format date-time
   */
  UpdateDateTime: string;
  /** Team assignment for the transaction */
  TeamAssignment: TeamAssignment;
  /**
   * Price for the BuySell (from session)
   * @format double
   * @min 0
   * @max 999.99
   */
  Price: number;
  /** Payment method used to complete the BuySell */
  PaymentMethod?: null | PaymentMethodType;
  /**
   * User Id creating BuySell
   * @maxLength 128
   */
  CreateByUserId?: null | string;
  /**
   * User Id updating BuySell
   * @maxLength 128
   */
  UpdateByUserId?: null | string;
  /**
   * Queue position of the Buyer
   * @format int32
   */
  QueuePosition?: number;
  /**
   * Transaction status of BuySell
   * @maxLength 128
   */
  TransactionStatus?: null | string;
  /** Indicates if the seller note has been flagged */
  SellerNoteFlagged: boolean;
  /** Indicates if the buyer note has been flagged */
  BuyerNoteFlagged: boolean;
  /** Buyer details */
  Buyer?: null | UserDetailedResponse;
  /** Seller details */
  Seller?: null | UserDetailedResponse;
}

export interface BuySellStatusResponse {
  /** Indicates if the action is allowed */
  IsAllowed: boolean;
  /**
   * Explanation of why action is/isn't allowed
   * @minLength 1
   */
  Reason: string;
  /**
   * Time until action is allowed (if applicable)
   * @pattern ^-?(\d+\.)?\d{2}:\d{2}:\d{2}(\.\d{1,7})?$
   */
  TimeUntilAllowed?: null | string;
  /** The buy action the front end should present for this user/session */
  BuyActionState?: BuyActionState;
  /** The lottery tier that applies (when entering/in a lottery) */
  LotteryClass?: null | LotteryClass;
  /**
   * Time until the applicable lottery draw (when entering/in a lottery)
   * @pattern ^-?(\d+\.)?\d{2}:\d{2}:\d{2}(\.\d{1,7})?$
   */
  TimeUntilDraw?: null | string;
  /** The player's own lottery action (EnterLottery/InLottery) offered alongside an impersonating Admin's buy override */
  LotteryActionState?: null | BuyActionState;
}

export interface ChangePasswordRequest {
  /**
   * User's current password
   * @minLength 8
   * @maxLength 100
   */
  CurrentPassword: string;
  /**
   * New password to set
   * @minLength 8
   * @maxLength 100
   */
  NewPassword: string;
  /**
   * Confirmation of new password
   * @minLength 8
   * @maxLength 100
   */
  ConfirmNewPassword: string;
}

export interface ConfirmEmailRequest {
  /**
   * Email confirmation token
   * @minLength 1
   * @maxLength 1024
   */
  Token: string;
  /**
   * Email address to confirm
   * @format email
   * @minLength 1
   * @maxLength 256
   */
  Email: string;
}

export interface CreateRegularSetRequest {
  /**
   * Description of the regular set
   * @minLength 1
   */
  Description: string;
  /**
   * Day of the week (0 = Sunday, 6 = Saturday)
   * @format int32
   * @min 0
   * @max 6
   */
  DayOfWeek: number;
}

export interface CreateSessionRequest {
  /**
   * Date and time when the session is scheduled
   * @format date-time
   */
  SessionDate: string;
  /**
   * Notes about the session
   * @maxLength 4000
   */
  Note?: null | string;
  /**
   * Associated regular set identifier
   * @format int32
   */
  RegularSetId: number;
  /**
   * Minimum number of days before session to allow buying
   * @format int32
   * @min 0
   * @max 365
   */
  BuyDayMinimum: number;
  /**
   * Cost of the session
   * @format double
   * @min 0
   * @max 1000
   */
  Cost: number;
  /** Whether the lottery is enabled for this session */
  LotteryEnabled?: boolean;
  /**
   * Duration in minutes of each tier's lottery entry window
   * @format int32
   * @min 1
   * @max 1440
   */
  LotteryEntryWindowMinutes?: number;
}

export interface DashboardBuySell {
  /**
   * Unique identifier for the BuySell
   * @format int32
   */
  BuySellId: number;
  /**
   * Unique identifier for the session
   * @format int32
   */
  SessionId: number;
  /**
   * User Id of the buyer
   * @maxLength 128
   */
  BuyerUserId?: null | string;
  /**
   * User Id of the seller
   * @maxLength 128
   */
  SellerUserId?: null | string;
  /** Whether the buyer has sent payment */
  PaymentSent: boolean;
  /** Whether the seller has confirmed payment */
  PaymentReceived: boolean;
  /**
   * Price for the BuySell (from session)
   * @format double
   * @min 0
   * @max 999.99
   */
  Price: number;
  /** Buyer's name */
  Buyer?: null | DashboardCounterparty;
  /** Seller's name */
  Seller?: null | DashboardCounterparty;
}

export interface DashboardCounterparty {
  /**
   * Unique identifier for the user
   * @minLength 1
   * @maxLength 128
   */
  Id: string;
  /**
   * User's first name
   * @maxLength 256
   */
  FirstName?: null | string;
  /**
   * User's last name
   * @maxLength 256
   */
  LastName?: null | string;
}

export interface DashboardQueueEntry {
  /**
   * Unique identifier for the BuySell
   * @format int32
   */
  BuySellId: number;
  /**
   * User Id of the buyer
   * @maxLength 128
   */
  BuyerUserId?: null | string;
  /**
   * User Id of the seller
   * @maxLength 128
   */
  SellerUserId?: null | string;
  /**
   * Position in the buying queue
   * @minLength 1
   * @maxLength 50
   */
  QueueStatus: string;
}

export interface DashboardResponse {
  /** Every upcoming session, soonest first, cancelled ones included */
  UpcomingSessions: SessionBasicResponse[];
  /** Roster and buy/sell detail for the nearest upcoming sessions that are not cancelled, soonest first */
  Sessions: DashboardSessionResponse[];
  /** The signed-in user's completed transactions still awaiting payment or confirmation, with counterparty names */
  PendingPayments: DashboardBuySell[];
  /** Past sessions the signed-in user played in net, counted by calendar year */
  GoalieStartsByYear: GoalieStartsYear[];
}

export interface DashboardRosterPlayer {
  /**
   * User Id of the player
   * @minLength 1
   * @maxLength 128
   */
  UserId: string;
  /**
   * First name of the player
   * @minLength 1
   * @maxLength 256
   */
  FirstName: string;
  /**
   * Last name of the player
   * @minLength 1
   * @maxLength 256
   */
  LastName: string;
  /** Team assignment (1 for Light, 2 for Dark) */
  TeamAssignment: TeamAssignment;
  /** Position for the player */
  Position: PositionPreference;
  /**
   * Position name for the player
   * @minLength 1
   * @maxLength 256
   */
  CurrentPosition: string;
  /** Whether the player is currently playing */
  IsPlaying: boolean;
}

export interface DashboardSessionResponse {
  /**
   * Buy window for the session
   * @format date-time
   */
  BuyWindow?: string;
  /**
   * Buy window for preferred users
   * @format date-time
   */
  BuyWindowPreferred?: string;
  /**
   * Buy window for preferred plus users
   * @format date-time
   */
  BuyWindowPreferredPlus?: string;
  /** Current roster for the session, in the same order as the session page */
  CurrentRosters: DashboardRosterPlayer[];
  /** Buy/sell transactions for the session, by BuySellId */
  BuySells: DashboardBuySell[];
  /** Buying queue for the session, by BuySellId */
  BuyingQueues: DashboardQueueEntry[];
  /**
   * Unique identifier for the session
   * @format int32
   */
  SessionId: number;
  /**
   * Date and time when the session was created
   * @format date-time
   */
  CreateDateTime: string;
  /**
   * Date and time when the session was last updated
   * @format date-time
   */
  UpdateDateTime: string;
  /** Additional notes about the session */
  Note?: null | string;
  /**
   * Date and time when the session is scheduled
   * @format date-time
   */
  SessionDate: string;
  /**
   * Associated regular set identifier
   * @format int32
   */
  RegularSetId?: null | number;
  /**
   * Minimum number of days before session to allow buying
   * @format int32
   * @min 0
   * @max 365
   */
  BuyDayMinimum?: null | number;
  /**
   * Cost of the session
   * @format double
   */
  Cost?: null | number;
  /** Goalies playing in the session (roster rows with Position = Goalie), ordered by when they joined */
  Goalies: SessionGoalie[];
}

export interface DuplicateRegularSetRequest {
  /**
   * Regular Set identifier
   * @format int32
   */
  RegularSetId: number;
  /**
   * New Regular Set description
   * @minLength 1
   */
  Description: string;
}

/** Detailed error information */
export interface ErrorDetail {
  /**
   * Error code identifying the type of error
   * @maxLength 50
   */
  Code?: null | string;
  /**
   * Human-readable error message
   * @maxLength 500
   */
  Message?: null | string;
  /**
   * Name of the field that caused the error, if applicable
   * @maxLength 100
   */
  Field?: null | string;
}

export interface ForgotPasswordRequest {
  /**
   * Frontend URL for password reset link
   * @format uri
   * @minLength 1
   * @maxLength 2048
   */
  FrontendUrl: string;
  /**
   * Email address for password reset
   * @format email
   * @minLength 1
   * @maxLength 256
   */
  Email: string;
}

export interface GoalieStartsYear {
  /**
   * Calendar year of the sessions
   * @format int32
   */
  Year: number;
  /**
   * Number of sessions played in net that year
   * @format int32
   */
  Starts: number;
}

/** @format binary */
export type IFormFile = File;

export interface ImpersonationRequest {
  /**
   * User Id of the target user to impersonate
   * @minLength 1
   * @maxLength 128
   */
  TargetUserId: string;
}

export interface ImpersonationResponse {
  /**
   * JWT token for impersonation session
   * @minLength 1
   * @maxLength 2048
   */
  Token: string;
  /**
   * User Id of the impersonated user
   * @minLength 1
   * @maxLength 128
   */
  ImpersonatedUserId: string;
  /**
   * User Id of the original admin user
   * @minLength 1
   * @maxLength 128
   */
  OriginalUserId: string;
  /** Details of the impersonated user */
  ImpersonatedUser?: null | UserDetailedResponse;
  /**
   * Timestamp when impersonation started
   * @format date-time
   */
  StartTime: string;
}

export interface ImpersonationStatusResponse {
  /** Indicates if user is currently impersonating another user */
  IsImpersonating: boolean;
  /**
   * Original admin user Id if impersonating
   * @maxLength 128
   */
  OriginalUserId?: null | string;
  /**
   * Currently impersonated user Id
   * @maxLength 128
   */
  ImpersonatedUserId?: null | string;
  /**
   * Start time of current impersonation session
   * @format date-time
   */
  StartTime?: null | string;
}

export interface LockerRoom13Players {
  /**
   * Unique identifier for the user
   * @minLength 1
   * @maxLength 128
   */
  Id: string;
  /**
   * UserName of the user
   * @minLength 1
   * @maxLength 256
   */
  UserName: string;
  /**
   * Email address of the user
   * @format email
   * @maxLength 256
   */
  Email?: null | string;
  /**
   * First name of the user
   * @maxLength 256
   */
  FirstName?: null | string;
  /**
   * Last name of the user
   * @maxLength 256
   */
  LastName?: null | string;
  /** Indicates if user account is active */
  Active: boolean;
  /** Indicates if the user has preferred status */
  Preferred: boolean;
  /** Indicates if the user has preferred plus status */
  PreferredPlus: boolean;
  /** Indicates if user has Locker Room 13 access */
  LockerRoom13: boolean;
  /** Player's status in the roster */
  PlayerStatus: PlayerStatus;
}

export interface LockerRoom13Response {
  /**
   * Unique identifier for the session
   * @format int32
   */
  SessionId: number;
  /**
   * Date and time when the session is scheduled
   * @format date-time
   */
  SessionDate: string;
  /** List of players in LockerRoom13 */
  LockerRoom13Players: LockerRoom13Players[];
}

export interface LoginRequest {
  /**
   * UserName for login (email address)
   * @format email
   * @minLength 1
   * @maxLength 256
   */
  UserName: string;
  /**
   * User's password
   * @minLength 8
   * @maxLength 100
   */
  Password: string;
}

export interface LoginResponse {
  /**
   * JWT authentication token
   * @minLength 1
   * @maxLength 2048
   */
  Token: string;
  /**
   * Token expiration date and time
   * @format date-time
   */
  Expiration: string;
  /** UserDetailedResponse Record */
  UserDetailedResponse: UserDetailedResponse;
}

export interface LotteryEnterRequest {
  /**
   * Session identifier
   * @format int32
   */
  SessionId: number;
}

export interface LotteryEntrantResponse {
  /**
   * Unique identifier for the lottery entrant
   * @format int32
   */
  LotteryEntrantId: number;
  /**
   * User Id of the entrant
   * @maxLength 128
   */
  UserId?: null | string;
  /** First name of the entrant */
  FirstName?: null | string;
  /** Last name of the entrant */
  LastName?: null | string;
  /**
   * Profile photo url of the entrant
   * @maxLength 256
   */
  PhotoUrl?: null | string;
  /** Lottery tier the entrant is entered in */
  LotteryClass: LotteryClass;
  /** Status of the lottery entrant */
  Status: LotteryEntrantStatus;
  /**
   * Pick order assigned during the draw (1-based); null until drawn
   * @format int32
   */
  DrawOrder?: null | number;
  /**
   * Date and time the entrant was drawn; null until drawn
   * @format date-time
   */
  DrawDateTime?: null | string;
}

export interface LotteryWithdrawRequest {
  /**
   * Session identifier
   * @format int32
   */
  SessionId: number;
}

export interface PhotoResponse {
  /**
   * URL of the uploaded profile photo
   * @minLength 1
   */
  PhotoUrl: string;
  /**
   * Date and time when the photo was last updated
   * @format date-time
   */
  UpdateDateTime: string;
}

export interface ProblemDetails {
  type?: null | string;
  title?: null | string;
  /** @format int32 */
  status?: null | number;
  detail?: null | string;
  instance?: null | string;
}

export interface RegisterRequest {
  /**
   * Frontend URL for email confirmation link
   * @format uri
   * @minLength 1
   * @maxLength 2048
   */
  FrontendUrl: string;
  /**
   * Invitation code required for registration
   * @minLength 0
   * @maxLength 50
   */
  InviteCode: string;
  /**
   * Email address for registration
   * @format email
   * @minLength 1
   * @maxLength 256
   */
  Email: string;
  /**
   * User's password
   * @minLength 8
   * @maxLength 100
   * @pattern ^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[^\s]{8,}$
   */
  Password: string;
  /**
   * Confirmation of password
   * @minLength 1
   * @maxLength 100
   */
  ConfirmPassword: string;
  /**
   * User's first name
   * @minLength 0
   * @maxLength 50
   */
  FirstName: string;
  /**
   * User's last name
   * @minLength 0
   * @maxLength 50
   */
  LastName: string;
}

export interface RegisterResponse {
  /**
   * Unique identifier for the user
   * @minLength 1
   * @maxLength 128
   */
  Id: string;
  /**
   * UserName of the user
   * @minLength 1
   * @maxLength 256
   */
  UserName: string;
  /**
   * Email address of the user
   * @format email
   * @maxLength 256
   */
  Email?: null | string;
  /**
   * First name of the user
   * @maxLength 256
   */
  FirstName?: null | string;
  /**
   * Last name of the user
   * @maxLength 256
   */
  LastName?: null | string;
}

export interface RegularDetailedResponse {
  /**
   * Regular set identifier
   * @format int32
   */
  RegularSetId: number;
  /**
   * User identifier
   * @minLength 1
   */
  UserId: string;
  /** Team assignment for the regular player */
  TeamAssignment: TeamAssignment;
  /** Position preference for the regular player */
  PositionPreference: PositionPreference;
  /** Detailed user information */
  User?: null | UserDetailedResponse;
}

export interface RegularResponse {
  /**
   * Regular set identifier
   * @format int32
   */
  RegularSetId: number;
  /**
   * User Id of the regular player
   * @maxLength 128
   */
  UserId?: null | string;
  /** Team assignment for the regular player */
  TeamAssignment: TeamAssignment;
  /** Position preference for the regular player */
  PositionPreference: PositionPreference;
  /** User details */
  User?: null | UserDetailedResponse;
}

export interface RegularSetDetailedResponse {
  /**
   * Unique identifier for the regular set
   * @format int32
   */
  RegularSetId: number;
  /** Description of the regular set */
  Description?: null | string;
  /**
   * Day of the week (0 = Sunday, 6 = Saturday)
   * @format int32
   * @min 0
   * @max 6
   */
  DayOfWeek: number;
  /**
   * Date and time when the regular set was created
   * @format date-time
   */
  CreateDateTime: string;
  /** Indicates if the regular set is archived */
  Archived: boolean;
  /** List of regular players in this set */
  Regulars?: null | RegularDetailedResponse[];
}

export interface RegularSetResponse {
  /**
   * Unique identifier for the regular set
   * @format int32
   */
  RegularSetId: number;
  /** Description of the regular set */
  Description?: null | string;
  /**
   * Day of the week
   * @format int32
   * @min 0
   * @max 6
   */
  DayOfWeek: number;
  /**
   * Date and time of creation
   * @format date-time
   */
  CreateDateTime: string;
  /** Indicates if the regular set is archived */
  Archived: boolean;
  /** Regular players in the set */
  Regulars?: null | RegularResponse[];
}

export interface ResetPasswordRequest {
  /**
   * Email address associated with reset request
   * @format email
   * @minLength 1
   * @maxLength 256
   */
  Email: string;
  /**
   * Password reset token from email
   * @minLength 1
   * @maxLength 1024
   */
  Token: string;
  /**
   * New password to set
   * @minLength 8
   * @maxLength 100
   * @pattern ^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[^\s]{8,}$
   */
  NewPassword: string;
  /**
   * Confirmation of new password
   * @minLength 1
   * @maxLength 100
   */
  ConfirmPassword: string;
}

export interface RevertImpersonationResponse {
  /**
   * New JWT token for original admin user
   * @minLength 1
   * @maxLength 2048
   */
  Token: string;
  /**
   * User Id of the original admin user
   * @minLength 1
   * @maxLength 128
   */
  OriginalUserId: string;
  /**
   * Timestamp when impersonation ended
   * @format date-time
   */
  EndTime: string;
}

export interface RosterPlayer {
  /**
   * Unique identifier for the roster entry
   * @format int32
   */
  SessionRosterId: number;
  /**
   * Session identifier
   * @format int32
   */
  SessionId: number;
  /**
   * User identifier
   * @minLength 1
   * @maxLength 128
   */
  UserId: string;
  /**
   * Email address of the user
   * @format email
   * @minLength 1
   * @maxLength 256
   */
  Email: string;
  /**
   * First name of the player
   * @minLength 1
   * @maxLength 256
   */
  FirstName: string;
  /**
   * Last name of the player
   * @minLength 1
   * @maxLength 256
   */
  LastName: string;
  /** Team assignment (1 for Light, 2 for Dark) */
  TeamAssignment: TeamAssignment;
  /** Position for the player */
  Position: PositionPreference;
  /**
   * Position name for the player
   * @minLength 1
   * @maxLength 256
   */
  CurrentPosition: string;
  /** Indicates if the player is currently playing */
  IsPlaying: boolean;
  /** Indicates if the player is a regular */
  IsRegular: boolean;
  /** Player's status in the roster */
  PlayerStatus: PlayerStatus;
  /**
   * Player's rating
   * @format double
   */
  Rating: number;
  /** Indicates if the player has preferred status */
  Preferred: boolean;
  /**
   * Profile Photo Url
   * @minLength 1
   * @maxLength 256
   */
  PhotoUrl: string;
  /** Indicates if the player has preferred plus status */
  PreferredPlus: boolean;
  /**
   * Last buy/sell transaction Id affecting this roster position
   * @format int32
   */
  LastBuySellId?: null | number;
  /**
   * Date and time when the player joined the roster
   * @format date-time
   */
  JoinedDateTime: string;
}

export interface SaveUserRequest {
  /**
   * User's first name
   * @maxLength 256
   */
  FirstName?: null | string;
  /**
   * User's last name
   * @maxLength 256
   */
  LastName?: null | string;
  /**
   * Emergency contact name
   * @maxLength 256
   */
  EmergencyName?: null | string;
  /**
   * Emergency contact phone number
   * @maxLength 20
   */
  EmergencyPhone?: null | string;
  /**
   * Jersey Number
   * @format int32
   * @min 0
   * @max 98
   */
  JerseyNumber: number;
  /** User's notification preference setting */
  NotificationPreference?: null | NotificationPreference;
  /** User's position preference setting */
  PositionPreference?: null | PositionPreference;
  /** User's shoot preference setting */
  Shoots?: null | ShootPreference;
}

export interface SellRequest {
  /**
   * Session identifier
   * @format int32
   */
  SessionId: number;
  /**
   * Seller's note for the BuySell
   * @maxLength 4000
   */
  Note?: null | string;
}

export interface ServiceBusCommsMessage {
  /**
   * Required message metadata (Type, etc)
   * @minLength 1
   */
  Metadata: Record<string, string>;
  /**
   * Communication method and destination (Email, SMS, etc)
   * @minLength 1
   */
  CommunicationMethod: Record<string, string>;
  /**
   * Related entity IDs (Email, SessionId, etc)
   * @minLength 1
   */
  RelatedEntities: Record<string, string>;
  /** Type-specific message payload data */
  MessageData?: null | Record<string, string>;
  /** List of email addresses to notify */
  NotificationEmails?: null | string[];
  /** List of device IDs for push notifications */
  NotificationDeviceIds?: null | string[];
}

export interface SessionBasicResponse {
  /**
   * Unique identifier for the session
   * @format int32
   */
  SessionId: number;
  /**
   * Date and time when the session was created
   * @format date-time
   */
  CreateDateTime: string;
  /**
   * Date and time when the session was last updated
   * @format date-time
   */
  UpdateDateTime: string;
  /** Additional notes about the session */
  Note?: null | string;
  /**
   * Date and time when the session is scheduled
   * @format date-time
   */
  SessionDate: string;
  /**
   * Associated regular set identifier
   * @format int32
   */
  RegularSetId?: null | number;
  /**
   * Minimum number of days before session to allow buying
   * @format int32
   * @min 0
   * @max 365
   */
  BuyDayMinimum?: null | number;
  /**
   * Cost of the session
   * @format double
   */
  Cost?: null | number;
  /** Goalies playing in the session (roster rows with Position = Goalie), ordered by when they joined */
  Goalies: SessionGoalie[];
}

export interface SessionDetailedResponse {
  /**
   * Buy window for the session
   * @format date-time
   */
  BuyWindow?: string;
  /**
   * Buy window for preferred users
   * @format date-time
   */
  BuyWindowPreferred?: string;
  /**
   * Buy window for preferred plus users
   * @format date-time
   */
  BuyWindowPreferredPlus?: string;
  /** Whether the lottery is enabled for this session */
  LotteryEnabled: boolean;
  /**
   * Duration in minutes of each tier's lottery entry window
   * @format int32
   */
  LotteryEntryWindowMinutes: number;
  /**
   * Lottery entry window opens for the session (standard tier)
   * @format date-time
   */
  LotteryEntryOpenStandard?: string;
  /**
   * Lottery entry window opens for preferred users
   * @format date-time
   */
  LotteryEntryOpenPreferred?: string;
  /**
   * Lottery entry window opens for preferred plus users
   * @format date-time
   */
  LotteryEntryOpenPreferredPlus?: string;
  /**
   * Lottery draw time for the session (standard tier)
   * @format date-time
   */
  LotteryDrawStandard?: string;
  /**
   * Lottery draw time for preferred users
   * @format date-time
   */
  LotteryDrawPreferred?: string;
  /**
   * Lottery draw time for preferred plus users
   * @format date-time
   */
  LotteryDrawPreferredPlus?: string;
  /** Buy/sell transactions associated with the session */
  BuySells?: null | BuySellResponse[];
  /** Activity logs associated with the session */
  ActivityLogs?: null | ActivityLogResponse[];
  /** Lottery entrants associated with the session */
  LotteryEntrants?: null | LotteryEntrantResponse[];
  /** Regular set details for the session */
  RegularSet?: null | RegularSetResponse;
  /** Current roster state for the session */
  CurrentRosters?: null | RosterPlayer[];
  /** Buying queue for the session */
  BuyingQueues?: null | BuyingQueueItem[];
  /**
   * Unique identifier for the session
   * @format int32
   */
  SessionId: number;
  /**
   * Date and time when the session was created
   * @format date-time
   */
  CreateDateTime: string;
  /**
   * Date and time when the session was last updated
   * @format date-time
   */
  UpdateDateTime: string;
  /** Additional notes about the session */
  Note?: null | string;
  /**
   * Date and time when the session is scheduled
   * @format date-time
   */
  SessionDate: string;
  /**
   * Associated regular set identifier
   * @format int32
   */
  RegularSetId?: null | number;
  /**
   * Minimum number of days before session to allow buying
   * @format int32
   * @min 0
   * @max 365
   */
  BuyDayMinimum?: null | number;
  /**
   * Cost of the session
   * @format double
   */
  Cost?: null | number;
  /** Goalies playing in the session (roster rows with Position = Goalie), ordered by when they joined */
  Goalies: SessionGoalie[];
}

export interface SessionGoalie {
  /**
   * User Id of the goalie
   * @minLength 1
   * @maxLength 128
   */
  UserId: string;
  /**
   * First name of the goalie
   * @minLength 1
   * @maxLength 256
   */
  FirstName: string;
  /**
   * Last name of the goalie
   * @minLength 1
   * @maxLength 256
   */
  LastName: string;
  /**
   * Profile photo url of the goalie
   * @maxLength 256
   */
  PhotoUrl?: null | string;
  /** Whether the goalie is currently playing in the session */
  IsPlaying: boolean;
  /**
   * Date and time when the goalie joined the roster
   * @format date-time
   */
  JoinedDateTime: string;
}

export interface UpdateRegularPositionRequest {
  /**
   * Regular Set Id
   * @format int32
   */
  RegularSetId: number;
  /**
   * User Id
   * @minLength 1
   */
  UserId: string;
  /** New position (0: TBD, 1: Forward, 2: Defense) */
  NewPosition: PositionPreference;
}

export interface UpdateRegularSetRequest {
  /**
   * Regular Set identifier
   * @format int32
   */
  RegularSetId: number;
  /**
   * Description of the regular set
   * @minLength 1
   */
  Description: string;
  /**
   * Day of the week (0 = Sunday, 6 = Saturday)
   * @format int32
   * @min 0
   * @max 6
   */
  DayOfWeek: number;
  /** Indicates if the regular set is archived */
  Archived: boolean;
}

export interface UpdateRegularTeamRequest {
  /**
   * Regular Set Id
   * @format int32
   */
  RegularSetId: number;
  /**
   * User Id
   * @minLength 1
   */
  UserId: string;
  /** New team assignment (1: Light, 2: Dark) */
  NewTeamAssignment: TeamAssignment;
}

export interface UpdateRosterPlayingStatusRequest {
  /**
   * Session Id
   * @format int32
   */
  SessionId: number;
  /**
   * User Id
   * @minLength 1
   */
  UserId: string;
  /** Playing status true | false */
  IsPlaying: boolean;
  /**
   * Notes about the session
   * @maxLength 4000
   */
  Note?: null | string;
}

export interface UpdateRosterPositionRequest {
  /**
   * Session Id
   * @format int32
   */
  SessionId: number;
  /**
   * User Id
   * @minLength 1
   */
  UserId: string;
  /** New position (0: TBD, 1: Forward, 2: Defense, 3: Goalie) */
  NewPosition: PositionPreference;
}

export interface UpdateRosterTeamRequest {
  /**
   * Session Id
   * @format int32
   */
  SessionId: number;
  /**
   * User Id
   * @minLength 1
   */
  UserId: string;
  /** New team assignment (0 for TBD, 1 for Light, 2 for Dark) */
  NewTeamAssignment: TeamAssignment;
}

export interface UpdateSessionRequest {
  /**
   * Unique identifier for the session
   * @format int32
   */
  SessionId: number;
  /**
   * Date and time when the session is scheduled
   * @format date-time
   */
  SessionDate: string;
  /**
   * Notes about the session
   * @maxLength 4000
   */
  Note?: null | string;
  /**
   * Associated regular set identifier
   * @format int32
   */
  RegularSetId: number;
  /**
   * Minimum number of days before session to allow buying
   * @format int32
   * @min 0
   * @max 365
   */
  BuyDayMinimum: number;
  /**
   * Cost of the session
   * @format double
   * @min 0
   * @max 1000
   */
  Cost: number;
  /** Whether the lottery is enabled for this session */
  LotteryEnabled?: boolean;
  /**
   * Duration in minutes of each tier's lottery entry window
   * @format int32
   * @min 1
   * @max 1440
   */
  LotteryEntryWindowMinutes?: number;
}

export interface UserDetailedResponse {
  /**
   * Unique identifier for the user
   * @minLength 1
   * @maxLength 128
   */
  Id: string;
  /**
   * UserName of the user
   * @minLength 1
   * @maxLength 256
   */
  UserName: string;
  /**
   * Email address of the user
   * @format email
   * @maxLength 256
   */
  Email?: null | string;
  /**
   * First name of the user
   * @maxLength 256
   */
  FirstName?: null | string;
  /**
   * Last name of the user
   * @maxLength 256
   */
  LastName?: null | string;
  /** Indicates if user account is active */
  Active: boolean;
  /** Indicates if the user has preferred status */
  Preferred: boolean;
  /** Indicates if the user has preferred plus status */
  PreferredPlus: boolean;
  /** User's notification preferences */
  NotificationPreference?: null | NotificationPreference;
  /** User's position preferences */
  PositionPreference?: null | PositionPreference;
  /**
   * Emergency contact name
   * @maxLength 256
   */
  EmergencyName?: null | string;
  /**
   * Emergency contact phone number
   * @maxLength 20
   */
  EmergencyPhone?: null | string;
  /**
   * Jersey Number
   * @format int32
   * @min 0
   * @max 98
   */
  JerseyNumber: number;
  /** Indicates if user has Locker Room 13 access */
  LockerRoom13: boolean;
  /**
   * Profile Photo Url
   * @maxLength 256
   */
  PhotoUrl?: null | string;
  /** User's shoot preference */
  Shoots?: null | ShootPreference;
  /**
   * Date and time when lockout ends
   * @format date-time
   */
  DateCreated?: null | string;
  /**
   * Roles of user
   * @maxItems 256
   */
  Roles?: string[];
  /**
   * User's rating
   * @format double
   * @min 0
   * @max 10
   */
  Rating: number;
  /** User's payment methods */
  PaymentMethods?: null | UserPaymentMethodResponse[];
  /** User's transactions as buyer */
  BuyerTransactions?: null | BuySellResponse[];
  /** User's transactions as seller */
  SellerTransactions?: null | BuySellResponse[];
}

export interface UserPaymentMethodRequest {
  /** Type of payment method */
  MethodType: PaymentMethodType;
  /**
   * Payment identifier (email, username, etc.)
   * @minLength 1
   * @maxLength 256
   */
  Identifier: string;
  /**
   * Order of preference for this payment method
   * @format int32
   * @min 1
   * @max 100
   */
  PreferenceOrder: number;
  /** Whether this payment method is active */
  IsActive?: boolean;
}

export interface UserPaymentMethodResponse {
  /**
   * Unique identifier for the payment method
   * @format int32
   */
  UserPaymentMethodId: number;
  /** Type of payment method */
  MethodType: PaymentMethodType;
  /**
   * Payment identifier (email, username, etc.)
   * @minLength 1
   */
  Identifier: string;
  /**
   * Order of preference for this payment method
   * @format int32
   */
  PreferenceOrder: number;
  /** Whether this payment method is currently active */
  IsActive: boolean;
}

export interface UserStatsResponse {
  /**
   * Date when user became a member
   * @format date-time
   */
  MemberSince: string;
  /**
   * Games played in current year
   * @format int32
   */
  CurrentYearGamesPlayed: number;
  /**
   * Games played in prior year
   * @format int32
   */
  PriorYearGamesPlayed: number;
  /**
   * Spots bought in current year
   * @format int32
   */
  CurrentYearBoughtTotal: number;
  /**
   * Spots bought in prior year
   * @format int32
   */
  PriorYearBoughtTotal: number;
  /**
   * Date of last bought session
   * @format date-time
   */
  LastBoughtSessionDate?: null | string;
  /**
   * Spots sold in current year
   * @format int32
   */
  CurrentYearSoldTotal: number;
  /**
   * Spots sold in prior year
   * @format int32
   */
  PriorYearSoldTotal: number;
  /**
   * Games played two years ago
   * @format int32
   */
  TwoYearsAgoGamesPlayed: number;
  /**
   * Spots bought two years ago
   * @format int32
   */
  TwoYearsAgoBoughtTotal: number;
  /**
   * Spots sold two years ago
   * @format int32
   */
  TwoYearsAgoSoldTotal: number;
  /**
   * Date of last sold session
   * @format date-time
   */
  LastSoldSessionDate?: null | string;
  /** Most frequently played position */
  MostPlayedPosition?: null | string;
  /**
   * Current active buy requests
   * @format int32
   */
  CurrentBuyRequests: number;
  /** Indicates if user is a regular for upcoming Wednesday sessions */
  WednesdayRegular: boolean;
  /** Indicates if user is a regular for upcoming Friday sessions */
  FridayRegular: boolean;
}
