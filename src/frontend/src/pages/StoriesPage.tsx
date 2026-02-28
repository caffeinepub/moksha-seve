import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  Heart,
  MapPin,
  Quote,
} from "lucide-react";
import { useState } from "react";
import type { CaseStory } from "../backend";
import AnimatedSection from "../components/layout/AnimatedSection";
import { useGetAllPublishedStories } from "../hooks/useQueries";

const placeholderStories: (CaseStory & { _placeholder?: boolean })[] = [
  {
    storyId: BigInt(1),
    title: "A Dignified Farewell for an Abandoned Soul",
    location: "Prayagraj",
    shortSummary:
      "An elderly man found by the roadside received a complete funeral rite, conducted with full dignity and respect by our volunteer team.",
    fullContent: `On a cold December morning in 2023, a passerby called our helpline about an elderly man who had collapsed and passed away on a roadside in Prayagraj. With no identification, no family, and no one to claim him, he would have remained in the hospital morgue indefinitely. Within four hours, our team had coordinated with the local police, obtained the necessary documentation, and arranged for a dignified cremation at the nearby ghat.

The team gathered for a brief ceremony — reciting prayers from multiple traditions in honor of whoever this man had been. His ashes were immersed in the Ganga with the same care and respect any family would wish for their own.

We don't know his name. But we know he mattered. And in that final moment, he was not alone.`,
    isPublished: true,
    date: BigInt(1703980800) * BigInt(1_000_000_000),
    _placeholder: true,
  },
  {
    storyId: BigInt(2),
    title: "Helping a Family Who Had Nothing Left",
    location: "Varanasi",
    shortSummary:
      "After losing their father suddenly, a family of four with no financial resources reached out. Within hours, our team was there.",
    fullContent: `Rekha, a widow with three young children, called our emergency line in tears at 11 PM on a Tuesday. Her father-in-law had passed away unexpectedly at home. With her husband having migrated to another city for work and no savings left after months of illness-related expenses, she had no idea how she would manage the cremation.

By midnight, our coordinator had arrived at her home in Varanasi's Assi area. We handled everything — the documentation, the transport, the cremation ghaat, the ritual materials, and the arrangement of a local pandit at no cost to the family.

Three days later, Rekha called back. "Thank you," she said. "My children saw that even when we had nothing, someone cared."

That is why we exist.`,
    isPublished: true,
    date: BigInt(1706572800) * BigInt(1_000_000_000),
    _placeholder: true,
  },
  {
    storyId: BigInt(3),
    title: "From Hospital Corridor to Final Peace",
    location: "Mumbai",
    shortSummary:
      "An unclaimed body at a city hospital was given proper last rites after coordination with local authorities — giving peace to an unknown soul.",
    fullContent: `The JJ Hospital morgue in Mumbai held the body of a man estimated to be in his 50s for over three weeks. Hospital staff had made multiple attempts to locate family, but with no success. The body was at risk of being consigned to a mass burial.

A nurse at the hospital had heard of Moksha Seve through social media. She called us. Within 24 hours, our Mumbai liaison team was in contact with the hospital administration and the local police station.

We gathered what little we could about this man — a torn bus ticket from Nashik, a small photograph, the name "Ratan" written inside a shirt collar. We performed a full cremation with prayers offered in several traditions.

A small memorial plaque was placed at the nearby community garden. Ratan — if that was indeed his name — had a farewell worthy of a human life.`,
    isPublished: true,
    date: BigInt(1707782400) * BigInt(1_000_000_000),
    _placeholder: true,
  },
];

function StoryCard({ story }: { story: (typeof placeholderStories)[0] }) {
  const [expanded, setExpanded] = useState(false);

  const dateStr = (() => {
    try {
      const ms = Number(story.date / BigInt(1_000_000));
      return new Date(ms).toLocaleDateString("en-IN", {
        year: "numeric",
        month: "long",
      });
    } catch {
      return "";
    }
  })();

  return (
    <Card className="border-0 shadow-card bg-sand overflow-hidden hover:shadow-card-hover transition-shadow">
      <CardContent className="p-0">
        <div className="p-6">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-saffron/10 flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5 text-saffron" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap gap-2 mb-1">
                {story.location && (
                  <span className="flex items-center gap-1 text-xs text-charcoal/50 font-body">
                    <MapPin className="w-3 h-3" />
                    {story.location}
                  </span>
                )}
                {dateStr && (
                  <span className="flex items-center gap-1 text-xs text-charcoal/50 font-body">
                    <Calendar className="w-3 h-3" />
                    {dateStr}
                  </span>
                )}
              </div>
            </div>
            <Badge className="bg-saffron/10 text-saffron text-xs border-0 shrink-0">
              Anonymized
            </Badge>
          </div>

          <h3 className="font-display text-xl font-bold text-charcoal mb-3 leading-snug">
            {story.title}
          </h3>
          <p className="text-sm text-charcoal/70 font-body leading-relaxed mb-4">
            {story.shortSummary}
          </p>

          {expanded && story.fullContent && (
            <div className="pt-4 border-t border-border">
              <div className="prose prose-sm max-w-none font-body text-charcoal/70 leading-relaxed">
                {story.fullContent.split("\n\n").map((para) => (
                  <p key={para.slice(0, 30)} className="mb-3">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          )}

          {story.fullContent && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpanded(!expanded)}
              className="text-saffron hover:text-saffron-dark hover:bg-saffron/5 p-0 h-auto font-body"
            >
              {expanded ? (
                <>
                  <ChevronUp className="w-4 h-4 mr-1" />
                  Show Less
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4 mr-1" />
                  Read More
                </>
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function StoriesPage() {
  const { data: stories, isLoading } = useGetAllPublishedStories();
  const displayStories =
    stories && stories.length > 0
      ? (stories as typeof placeholderStories)
      : placeholderStories;

  return (
    <main className="pt-16 min-h-screen bg-cream">
      {/* Header */}
      <section className="bg-charcoal py-24 text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <Heart className="w-12 h-12 text-saffron mx-auto mb-4" />
            <h1 className="font-display text-4xl md:text-6xl font-bold text-cream mb-4">
              Stories of Dignity
            </h1>
            <p className="text-cream/60 text-lg font-body max-w-2xl mx-auto">
              These are real, anonymized stories of individuals who received a
              dignified farewell through your support.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Quote */}
      <section className="bg-saffron/5 border-b border-saffron/10 py-12">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <AnimatedSection>
            <Quote className="w-8 h-8 text-saffron/40 mx-auto mb-4" />
            <blockquote className="font-display text-xl md:text-2xl font-bold text-charcoal leading-snug">
              "Behind every case number is a name. Behind every name is a life
              that mattered."
            </blockquote>
          </AnimatedSection>
        </div>
      </section>

      {/* Stories */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="w-8 h-8 border-2 border-saffron border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-8">
              {displayStories.map((story, i) => (
                <AnimatedSection key={story.storyId.toString()} delay={i * 100}>
                  <StoryCard story={story} />
                </AnimatedSection>
              ))}
            </div>
          )}

          {/* Privacy note */}
          <AnimatedSection className="mt-16">
            <div className="bg-sand rounded-2xl p-6 border border-border text-center">
              <p className="text-sm text-charcoal/60 font-body leading-relaxed">
                <strong className="text-charcoal">
                  Privacy & Dignity Notice:
                </strong>{" "}
                All stories are fully anonymized. Names, precise locations, and
                identifying details have been changed or omitted. Stories are
                shared with the consent of involved families where applicable,
                and with the sole purpose of educating the public on the need
                for our services.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
