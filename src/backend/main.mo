import Map "mo:core/Map";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import OutCall "http-outcalls/outcall";
import Stripe "stripe/stripe";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  include MixinStorage();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type SupportType = {
    #emergencyCremation;
    #financialSupport;
    #unclaimedBody;
    #ritualSupport;
    #hospitalCoordination;
  };

  public type UrgencyLevel = {
    #critical;
    #high;
    #medium;
    #low;
  };

  public type CaseStatus = {
    #submitted;
    #underReview;
    #assigned;
    #inProgress;
    #completed;
    #closed;
  };

  public type AssistanceRequest = {
    caseId : Nat;
    requesterName : Text;
    requesterPhone : Text;
    requesterEmail : Text;
    deceasedName : Text;
    deceasedAge : Nat;
    deceasedGender : Text;
    locationAddress : Text;
    locationCity : Text;
    supportType : SupportType;
    urgencyLevel : UrgencyLevel;
    additionalNotes : Text;
    documentUrls : [Storage.ExternalBlob];
    status : CaseStatus;
    submittedAt : Time.Time;
  };

  public type PublicAssistanceRequest = {
    caseId : Nat;
    requesterName : Text;
    deceasedName : Text;
    deceasedAge : Nat;
    deceasedGender : Text;
    locationAddress : Text;
    locationCity : Text;
    supportType : SupportType;
    urgencyLevel : UrgencyLevel;
    additionalNotes : Text;
    documentUrls : [Storage.ExternalBlob];
    status : CaseStatus;
    submittedAt : Time.Time;
  };

  module AssistanceRequest {
    public func compare(a : AssistanceRequest, b : AssistanceRequest) : Order.Order {
      Nat.compare(a.caseId, b.caseId);
    };

    public func toPublic(request : AssistanceRequest) : PublicAssistanceRequest {
      {
        caseId = request.caseId;
        requesterName = request.requesterName;
        deceasedName = request.deceasedName;
        deceasedAge = request.deceasedAge;
        deceasedGender = request.deceasedGender;
        locationAddress = request.locationAddress;
        locationCity = request.locationCity;
        supportType = request.supportType;
        urgencyLevel = request.urgencyLevel;
        additionalNotes = request.additionalNotes;
        documentUrls = request.documentUrls;
        status = request.status;
        submittedAt = request.submittedAt;
      };
    };
  };

  public type DonationType = {
    #oneTime;
    #monthly;
    #sponsorCremation;
    #corporateCSR;
  };

  public type DonationStatus = {
    #pending;
    #completed;
    #failed;
    #refunded;
  };

  public type Donation = {
    donationId : Nat;
    donorName : Text;
    donorEmail : Text;
    donationType : DonationType;
    amount : Nat;
    currency : Text;
    stripePaymentIntentId : Text;
    status : DonationStatus;
    createdAt : Time.Time;
  };

  public type VolunteerRole = {
    #groundSupport;
    #medicalLiaison;
    #documentation;
    #transportation;
  };

  public type VolunteerProfile = {
    volunteerId : Nat;
    userId : Principal;
    fullName : Text;
    phone : Text;
    email : Text;
    city : Text;
    role : VolunteerRole;
    availability : Bool;
    assignedCases : [Nat];
    joinedAt : Time.Time;
  };

  public type CaseStory = {
    storyId : Nat;
    title : Text;
    shortSummary : Text;
    fullContent : Text;
    location : Text;
    date : Time.Time;
    isPublished : Bool;
  };

  public type ReportType = {
    #monthly;
    #annual;
    #caseSummary;
  };

  public type Report = {
    reportId : Nat;
    title : Text;
    reportType : ReportType;
    fileUrl : Storage.ExternalBlob;
    month : ?Nat;
    year : ?Nat;
    description : Text;
    uploadedAt : Time.Time;
  };

  public type ContactMessage = {
    messageId : Nat;
    name : Text;
    email : Text;
    phone : Text;
    subject : Text;
    message : Text;
    isEmergency : Bool;
    submittedAt : Time.Time;
    isRead : Bool;
  };

  public type AuditLogEntry = {
    action : Text;
    actorId : Principal;
    timestamp : Time.Time;
    targetId : Text;
  };

  var nextAssistanceRequestId = 0;
  var nextDonationId = 0;
  var nextVolunteerId = 0;
  var nextStoryId = 0;
  var nextReportId = 0;
  var nextMessageId = 0;

  // Data stores
  let assistanceRequests = Map.empty<Nat, AssistanceRequest>();
  let donations = Map.empty<Nat, Donation>();
  let volunteerProfiles = Map.empty<Principal, VolunteerProfile>();
  let caseStories = Map.empty<Nat, CaseStory>();
  let reports = Map.empty<Nat, Report>();
  let contactMessages = Map.empty<Nat, ContactMessage>();
  let auditLogEntries = Map.empty<Text, AuditLogEntry>();

  // STRIPE
  var configuration : ?Stripe.StripeConfiguration = null;

  module PublicAssistanceRequest {
    public func compare(a : PublicAssistanceRequest, b : PublicAssistanceRequest) : Order.Order {
      Nat.compare(a.caseId, b.caseId);
    };
  };

  // ASSISTANCE REQUESTS

  public shared ({ caller }) func submitAssistanceRequest(request : AssistanceRequest) : async Nat {
    logAction("submitAssistanceRequest by " # caller.toText(), caller, request.caseId.toText());

    let newRequest : AssistanceRequest = {
      caseId = nextAssistanceRequestId;
      requesterName = request.requesterName;
      requesterPhone = request.requesterPhone;
      requesterEmail = request.requesterEmail;
      deceasedName = request.deceasedName;
      deceasedAge = request.deceasedAge;
      deceasedGender = request.deceasedGender;
      locationAddress = request.locationAddress;
      locationCity = request.locationCity;
      supportType = request.supportType;
      urgencyLevel = request.urgencyLevel;
      additionalNotes = request.additionalNotes;
      documentUrls = request.documentUrls;
      status = #submitted;
      submittedAt = Time.now();
    };

    assistanceRequests.add(nextAssistanceRequestId, newRequest);
    nextAssistanceRequestId += 1;
    newRequest.caseId;
  };

  public query func getAssistanceRequest(caseId : Nat) : async PublicAssistanceRequest {
    switch (assistanceRequests.get(caseId)) {
      case (null) {
        Runtime.trap("Assistance request not found");
      };
      case (?request) {
        AssistanceRequest.toPublic(request);
      };
    };
  };

  public shared ({ caller }) func updateAssistanceRequestStatus(caseId : Nat, newStatus : CaseStatus) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update assistance request status");
    };

    let request = switch (assistanceRequests.get(caseId)) {
      case (null) {
        Runtime.trap("Assistance request not found");
      };
      case (?request) {
        request;
      };
    };

    logAction("updateAssistanceRequestStatus to " # debug_show (newStatus), caller, caseId.toText());

    let updatedRequest : AssistanceRequest = {
      caseId = request.caseId;
      requesterName = request.requesterName;
      requesterPhone = request.requesterPhone;
      requesterEmail = request.requesterEmail;
      deceasedName = request.deceasedName;
      deceasedAge = request.deceasedAge;
      deceasedGender = request.deceasedGender;
      locationAddress = request.locationAddress;
      locationCity = request.locationCity;
      supportType = request.supportType;
      urgencyLevel = request.urgencyLevel;
      additionalNotes = request.additionalNotes;
      documentUrls = request.documentUrls;
      status = newStatus;
      submittedAt = request.submittedAt;
    };

    assistanceRequests.add(caseId, updatedRequest);
  };

  public query func getAllAssistanceRequests() : async [PublicAssistanceRequest] {
    assistanceRequests.values().toArray().map(
      AssistanceRequest.toPublic
    ).sort();
  };

  public query func getPublicAssistanceRequests() : async [PublicAssistanceRequest] {
    assistanceRequests.values().toArray().map(
      AssistanceRequest.toPublic
    ).sort();
  };

  // DONATIONS

  public shared ({ caller }) func recordDonation(donation : Donation) : async Nat {
    logAction("recordDonation by " # caller.toText(), caller, donation.donationId.toText());

    let newDonation : Donation = {
      donationId = nextDonationId;
      donorName = donation.donorName;
      donorEmail = donation.donorEmail;
      donationType = donation.donationType;
      amount = donation.amount;
      currency = donation.currency;
      stripePaymentIntentId = donation.stripePaymentIntentId;
      status = donation.status;
      createdAt = Time.now();
    };

    donations.add(nextDonationId, newDonation);
    nextDonationId += 1;
    newDonation.donationId;
  };

  public shared ({ caller }) func updateDonationStatus(donationId : Nat, newStatus : DonationStatus) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update donation status");
    };

    let donation = switch (donations.get(donationId)) {
      case (null) {
        Runtime.trap("Donation not found");
      };
      case (?donation) {
        donation;
      };
    };

    logAction("updateDonationStatus to " # debug_show (newStatus), caller, donationId.toText());

    let updatedDonation : Donation = {
      donationId = donation.donationId;
      donorName = donation.donorName;
      donorEmail = donation.donorEmail;
      donationType = donation.donationType;
      amount = donation.amount;
      currency = donation.currency;
      stripePaymentIntentId = donation.stripePaymentIntentId;
      status = newStatus;
      createdAt = donation.createdAt;
    };

    donations.add(donationId, updatedDonation);
  };

  public query func getDonation(donationId : Nat) : async Donation {
    switch (donations.get(donationId)) {
      case (null) {
        Runtime.trap("Donation not found");
      };
      case (?donation) {
        donation;
      };
    };
  };

  public query ({ caller }) func getAllDonations() : async [Donation] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all donations");
    };
    donations.values().toArray();
  };

  public query func getPublicDonations() : async [Donation] {
    donations.values().toArray();
  };

  // VOLUNTEER PROFILES

  public shared ({ caller }) func registerVolunteer(profile : VolunteerProfile) : async Nat {
    logAction("registerVolunteer " # caller.toText(), caller, profile.volunteerId.toText());
    let newProfile : VolunteerProfile = {
      volunteerId = nextVolunteerId;
      userId = caller;
      fullName = profile.fullName;
      phone = profile.phone;
      email = profile.email;
      city = profile.city;
      role = profile.role;
      availability = profile.availability;
      assignedCases = [];
      joinedAt = Time.now();
    };

    volunteerProfiles.add(caller, newProfile);
    nextVolunteerId += 1;
    newProfile.volunteerId;
  };

  public shared ({ caller }) func toggleVolunteerAvailability() : async Bool {
    let profile = switch (volunteerProfiles.get(caller)) {
      case (null) {
        Runtime.trap("Volunteer profile not found. Please register as a volunteer first.");
      };
      case (?profile) {
        profile;
      };
    };

    logAction(
      "toggleVolunteerAvailability to " # debug_show (not profile.availability),
      caller,
      profile.volunteerId.toText(),
    );

    let updatedProfile : VolunteerProfile = {
      volunteerId = profile.volunteerId;
      userId = profile.userId;
      fullName = profile.fullName;
      phone = profile.phone;
      email = profile.email;
      city = profile.city;
      role = profile.role;
      availability = not profile.availability;
      assignedCases = profile.assignedCases;
      joinedAt = profile.joinedAt;
    };

    volunteerProfiles.add(caller, updatedProfile);
    updatedProfile.availability;
  };

  public shared ({ caller }) func assignCaseToVolunteer(volunteerId : Nat, caseId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can assign cases to volunteers");
    };

    let volunteer = volunteerProfiles.values().toArray().find(
      func(profile) {
        profile.volunteerId == volunteerId;
      }
    );

    let currentVolunteer = switch (volunteer) {
      case (null) {
        Runtime.trap("Volunteer not found");
      };
      case (?profile) {
        profile;
      };
    };

    logAction("assignCaseToVolunteer " # caseId.toText(), caller, volunteerId.toText());

    let updatedCases = currentVolunteer.assignedCases.concat([caseId]);

    let updatedProfile : VolunteerProfile = {
      volunteerId = currentVolunteer.volunteerId;
      userId = currentVolunteer.userId;
      fullName = currentVolunteer.fullName;
      phone = currentVolunteer.phone;
      email = currentVolunteer.email;
      city = currentVolunteer.city;
      role = currentVolunteer.role;
      availability = currentVolunteer.availability;
      assignedCases = updatedCases;
      joinedAt = currentVolunteer.joinedAt;
    };

    volunteerProfiles.add(updatedProfile.userId, updatedProfile);
  };

  public query ({ caller }) func getVolunteerProfile() : async VolunteerProfile {
    switch (volunteerProfiles.get(caller)) {
      case (null) {
        Runtime.trap("Volunteer profile not found. Please register as a volunteer first.");
      };
      case (?profile) {
        profile;
      };
    };
  };

  // CASE STORIES

  public shared ({ caller }) func createCaseStory(story : CaseStory) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create case stories");
    };

    let newStory : CaseStory = {
      storyId = nextStoryId;
      title = story.title;
      shortSummary = story.shortSummary;
      fullContent = story.fullContent;
      location = story.location;
      date = Time.now();
      isPublished = false;
    };

    logAction("createCaseStory " # nextStoryId.toText(), caller, newStory.storyId.toText());

    caseStories.add(nextStoryId, newStory);
    nextStoryId += 1;
  };

  public shared ({ caller }) func publishCaseStory(storyId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can publish case stories");
    };

    let story = switch (caseStories.get(storyId)) {
      case (null) {
        Runtime.trap("Case story not found");
      };
      case (?story) {
        story;
      };
    };

    logAction("publishCaseStory " # storyId.toText(), caller, storyId.toText());

    let updatedStory : CaseStory = {
      storyId = story.storyId;
      title = story.title;
      shortSummary = story.shortSummary;
      fullContent = story.fullContent;
      location = story.location;
      date = story.date;
      isPublished = true;
    };

    caseStories.add(storyId, updatedStory);
  };

  public query func getAllPublishedStories() : async [CaseStory] {
    caseStories.values().toArray().filter(
      func(story) { story.isPublished }
    );
  };

  // REPORTS

  public shared ({ caller }) func uploadReport(report : Report) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can upload reports");
    };

    let newReport : Report = {
      reportId = nextReportId;
      title = report.title;
      reportType = report.reportType;
      fileUrl = report.fileUrl;
      month = report.month;
      year = report.year;
      description = report.description;
      uploadedAt = Time.now();
    };

    logAction("uploadReport " # nextReportId.toText(), caller, newReport.reportId.toText());

    reports.add(nextReportId, newReport);
    nextReportId += 1;
  };

  public query func getAllReports() : async [Report] {
    reports.values().toArray();
  };

  // CONTACT MESSAGES

  public shared ({ caller }) func submitContactMessage(message : ContactMessage) : async Nat {
    logAction("submitContactMessage " # caller.toText(), caller, message.messageId.toText());

    let newMessage : ContactMessage = {
      messageId = nextMessageId;
      name = message.name;
      email = message.email;
      phone = message.phone;
      subject = message.subject;
      message = message.message;
      isEmergency = message.isEmergency;
      submittedAt = Time.now();
      isRead = false;
    };

    contactMessages.add(nextMessageId, newMessage);
    nextMessageId += 1;
    newMessage.messageId;
  };

  public shared ({ caller }) func markContactMessageAsRead(messageId : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can mark messages as read");
    };

    let message = switch (contactMessages.get(messageId)) {
      case (null) {
        Runtime.trap("Message not found");
      };
      case (?message) {
        message;
      };
    };

    logAction("markContactMessageAsRead", caller, messageId.toText());

    let updatedMessage : ContactMessage = {
      messageId = message.messageId;
      name = message.name;
      email = message.email;
      phone = message.phone;
      subject = message.subject;
      message = message.message;
      isEmergency = message.isEmergency;
      submittedAt = message.submittedAt;
      isRead = true;
    };

    contactMessages.add(messageId, updatedMessage);
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all contact messages");
    };
    contactMessages.values().toArray();
  };

  public query func getUnreadMessages() : async [ContactMessage] {
    contactMessages.values().toArray().filter(
      func(message) { not message.isRead }
    );
  };

  // AUDIT LOG

  func logAction(action : Text, actorId : Principal, targetId : Text) {
    let logEntry : AuditLogEntry = {
      action;
      actorId;
      timestamp = Time.now();
      targetId;
    };
    auditLogEntries.add(targetId, logEntry);
  };

  // STRIPE INTEGRATION

  public query func isStripeConfigured() : async Bool {
    configuration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    configuration := ?config;
  };

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (configuration) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
