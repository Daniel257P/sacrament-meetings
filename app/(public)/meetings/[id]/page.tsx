import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getMeetingById } from "@/lib/meetings-db";
import { MEETING_TYPE_LABELS, formatMeetingDate } from "@/lib/format";
import { notFound } from "next/navigation";
import MeetingDetail from "@/components/MeetingDetail";
import { fetchMeeting } from "@/lib/api";

type Params = PageProps<"/meetings/[id]">["params"];

// Each meeting gets its own title and description, e.g.
// "Sacrament Meeting – Sunday, November 15, 2026 | Sacrament Meeting Planner".
export async function generateMetadata({ params }: PageProps<"/meetings/[id]">): Promise<Metadata> {
  const { id } = await params;
  const meeting = /^\d+$/.test(id) ? await getMeetingById(Number(id)) : null;

  if (!meeting) {
    return {
      title: "Meeting Not Found",
      description: "This sacrament meeting could not be found.",
    };
  }

  const type = MEETING_TYPE_LABELS[meeting.meetingType];
  const date = formatMeetingDate(meeting.date);
  const speakers = meeting.speakers
    .filter((item) => item.type === "speaker")
    .map((item) => item.name);

  const title = `${type} – ${date}`;
  const description =
    `${type} program for ${date}, presided by ${meeting.presiding}` +
    (speakers.length > 0 ? `, with talks by ${speakers.join(", ")}.` : ".");

  return {
    title,
    description,
    openGraph: { title, description, type: "article" },
    twitter: { title, description },
  };
}

// Reads the id and fetches the meeting. It lives inside <Suspense> so the
// rest of the page (the back link) shows instantly while the data streams in.
async function MeetingContent({ params }: { params: Params }) {
  const { id } = await params;

  // Data comes from our own API route: GET /api/meetings/[id]
  const meeting = await fetchMeeting(id);
  if (!meeting) {
    notFound();
  }

  return <MeetingDetail meeting={meeting} />;
}

export default function MeetingPage({ params }: PageProps<"/meetings/[id]">) {
  return (
    <div className="flex flex-col gap-4">
      <Link
        href="/meetings"
        className="no-print self-start text-sm underline underline-offset-4"
      >
        ← Back to all meetings
      </Link>
      <Suspense fallback={<p role="status">Loading meeting program…</p>}>
        <MeetingContent params={params} />
      </Suspense>
    </div>
  );
}
