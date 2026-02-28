import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export type Time = bigint;
export interface AssistanceRequest {
    status: CaseStatus;
    documentUrls: Array<ExternalBlob>;
    urgencyLevel: UrgencyLevel;
    deceasedGender: string;
    additionalNotes: string;
    submittedAt: Time;
    deceasedAge: bigint;
    deceasedName: string;
    requesterEmail: string;
    supportType: SupportType;
    caseId: bigint;
    requesterName: string;
    locationCity: string;
    locationAddress: string;
    requesterPhone: string;
}
export interface VolunteerProfile {
    city: string;
    userId: Principal;
    joinedAt: Time;
    role: VolunteerRole;
    fullName: string;
    assignedCases: Array<bigint>;
    email: string;
    availability: boolean;
    volunteerId: bigint;
    phone: string;
}
export interface http_header {
    value: string;
    name: string;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface Report {
    month?: bigint;
    title: string;
    year?: bigint;
    description: string;
    reportType: ReportType;
    reportId: bigint;
    uploadedAt: Time;
    fileUrl: ExternalBlob;
}
export interface PublicAssistanceRequest {
    status: CaseStatus;
    documentUrls: Array<ExternalBlob>;
    urgencyLevel: UrgencyLevel;
    deceasedGender: string;
    additionalNotes: string;
    submittedAt: Time;
    deceasedAge: bigint;
    deceasedName: string;
    supportType: SupportType;
    caseId: bigint;
    requesterName: string;
    locationCity: string;
    locationAddress: string;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface Donation {
    donationType: DonationType;
    status: DonationStatus;
    donationId: bigint;
    createdAt: Time;
    donorName: string;
    currency: string;
    stripePaymentIntentId: string;
    donorEmail: string;
    amount: bigint;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface ContactMessage {
    isEmergency: boolean;
    messageId: bigint;
    subject: string;
    name: string;
    submittedAt: Time;
    isRead: boolean;
    email: string;
    message: string;
    phone: string;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface CaseStory {
    title: string;
    isPublished: boolean;
    fullContent: string;
    date: Time;
    storyId: bigint;
    shortSummary: string;
    location: string;
}
export enum CaseStatus {
    closed = "closed",
    assigned = "assigned",
    submitted = "submitted",
    underReview = "underReview",
    completed = "completed",
    inProgress = "inProgress"
}
export enum DonationStatus {
    pending = "pending",
    completed = "completed",
    refunded = "refunded",
    failed = "failed"
}
export enum DonationType {
    corporateCSR = "corporateCSR",
    oneTime = "oneTime",
    monthly = "monthly",
    sponsorCremation = "sponsorCremation"
}
export enum ReportType {
    caseSummary = "caseSummary",
    annual = "annual",
    monthly = "monthly"
}
export enum SupportType {
    unclaimedBody = "unclaimedBody",
    ritualSupport = "ritualSupport",
    emergencyCremation = "emergencyCremation",
    financialSupport = "financialSupport",
    hospitalCoordination = "hospitalCoordination"
}
export enum UrgencyLevel {
    low = "low",
    high = "high",
    critical = "critical",
    medium = "medium"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum VolunteerRole {
    transportation = "transportation",
    groundSupport = "groundSupport",
    documentation = "documentation",
    medicalLiaison = "medicalLiaison"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    assignCaseToVolunteer(volunteerId: bigint, caseId: bigint): Promise<void>;
    createCaseStory(story: CaseStory): Promise<void>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    getAllAssistanceRequests(): Promise<Array<PublicAssistanceRequest>>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllDonations(): Promise<Array<Donation>>;
    getAllPublishedStories(): Promise<Array<CaseStory>>;
    getAllReports(): Promise<Array<Report>>;
    getAssistanceRequest(caseId: bigint): Promise<PublicAssistanceRequest>;
    getCallerUserRole(): Promise<UserRole>;
    getDonation(donationId: bigint): Promise<Donation>;
    getPublicAssistanceRequests(): Promise<Array<PublicAssistanceRequest>>;
    getPublicDonations(): Promise<Array<Donation>>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    getUnreadMessages(): Promise<Array<ContactMessage>>;
    getVolunteerProfile(): Promise<VolunteerProfile>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    markContactMessageAsRead(messageId: bigint): Promise<void>;
    publishCaseStory(storyId: bigint): Promise<void>;
    recordDonation(donation: Donation): Promise<bigint>;
    registerVolunteer(profile: VolunteerProfile): Promise<bigint>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    submitAssistanceRequest(request: AssistanceRequest): Promise<bigint>;
    submitContactMessage(message: ContactMessage): Promise<bigint>;
    toggleVolunteerAvailability(): Promise<boolean>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    updateAssistanceRequestStatus(caseId: bigint, newStatus: CaseStatus): Promise<void>;
    updateDonationStatus(donationId: bigint, newStatus: DonationStatus): Promise<void>;
    uploadReport(report: Report): Promise<void>;
}
