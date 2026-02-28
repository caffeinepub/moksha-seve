import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AssistanceRequest,
  CaseStatus,
  CaseStory,
  ContactMessage,
  Report,
  ShoppingItem,
  VolunteerProfile,
} from "../backend";
import { useActor } from "./useActor";

// ─── Checkout session type ───────────────────────────────
export type CheckoutSession = {
  id: string;
  url: string;
};

// ─── Auth / Admin ────────────────────────────────────────
export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Assistance Requests ─────────────────────────────────
export function useSubmitAssistanceRequest() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (request: AssistanceRequest): Promise<bigint> => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitAssistanceRequest(request);
    },
  });
}

export function useGetAllAssistanceRequests() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allAssistanceRequests"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAssistanceRequests();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateAssistanceRequestStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      caseId,
      newStatus,
    }: {
      caseId: bigint;
      newStatus: CaseStatus;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateAssistanceRequestStatus(caseId, newStatus);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allAssistanceRequests"] });
    },
  });
}

// ─── Contact Messages ─────────────────────────────────────
export function useSubmitContactMessage() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (message: ContactMessage): Promise<bigint> => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitContactMessage(message);
    },
  });
}

export function useGetUnreadMessages() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["unreadMessages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUnreadMessages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllContactMessages() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allContactMessages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContactMessages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMarkMessageAsRead() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (messageId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.markContactMessageAsRead(messageId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["unreadMessages"] });
      queryClient.invalidateQueries({ queryKey: ["allContactMessages"] });
    },
  });
}

// ─── Volunteers ───────────────────────────────────────────
export function useRegisterVolunteer() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (profile: VolunteerProfile): Promise<bigint> => {
      if (!actor) throw new Error("Actor not available");
      return actor.registerVolunteer(profile);
    },
  });
}

export function useGetVolunteerProfile() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["volunteerProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getVolunteerProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useToggleVolunteerAvailability() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (): Promise<boolean> => {
      if (!actor) throw new Error("Actor not available");
      return actor.toggleVolunteerAvailability();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["volunteerProfile"] });
    },
  });
}

// ─── Stories ──────────────────────────────────────────────
export function useGetAllPublishedStories() {
  const { actor, isFetching } = useActor();
  return useQuery<CaseStory[]>({
    queryKey: ["publishedStories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPublishedStories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateCaseStory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (story: CaseStory) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createCaseStory(story);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publishedStories"] });
    },
  });
}

export function usePublishCaseStory() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (storyId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.publishCaseStory(storyId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publishedStories"] });
    },
  });
}

// ─── Reports ──────────────────────────────────────────────
export function useGetAllReports() {
  const { actor, isFetching } = useActor();
  return useQuery<Report[]>({
    queryKey: ["allReports"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllReports();
    },
    enabled: !!actor && !isFetching,
  });
}

// ─── Donations / Stripe ───────────────────────────────────
export function useCreateCheckoutSession() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (items: ShoppingItem[]): Promise<CheckoutSession> => {
      if (!actor) throw new Error("Actor not available");
      const baseUrl = `${window.location.protocol}//${window.location.host}`;
      const successUrl = `${baseUrl}/payment-success`;
      const cancelUrl = `${baseUrl}/payment-cancel`;
      const result = await actor.createCheckoutSession(
        items,
        successUrl,
        cancelUrl,
      );
      const session = JSON.parse(result) as CheckoutSession;
      if (!session?.url) {
        throw new Error("Stripe session missing url");
      }
      return session;
    },
  });
}

export function useGetStripeSessionStatus(sessionId: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["stripeSessionStatus", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) throw new Error("Actor or session ID missing");
      return actor.getStripeSessionStatus(sessionId);
    },
    enabled: !!actor && !isFetching && !!sessionId,
    refetchInterval: (query) => {
      if (query.state.data?.__kind__ === "completed") return false;
      return 2000;
    },
  });
}

export function useIsStripeConfigured() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isStripeConfigured"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isStripeConfigured();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllDonations() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allDonations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllDonations();
    },
    enabled: !!actor && !isFetching,
  });
}
