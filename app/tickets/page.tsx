import type { Metadata } from "next";
import IMWHeader from "@/components/imw/IMWHeader";
import IMWFooter from "@/components/imw/IMWFooter";
import TicketsView from "@/components/imw/tickets/TicketsView";
import "./tickets.css";

export const metadata: Metadata = {
  title: "Purchase Tickets — International Mining Week 2027 · Québec City",
  description:
    "Delegate passes for International Mining Week, May 31 – June 4, 2027 in Québec City. Conference days, evening events and golf.",
};

export default function TicketsPage() {
  return (
    <>
      <IMWHeader />
      <main className="flex flex-col flex-grow w-full bg-white">
        <TicketsView />
      </main>
      <IMWFooter />
    </>
  );
}
