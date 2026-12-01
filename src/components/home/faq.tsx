import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "@/components/shared/section-heading";

const FAQS = [
  {
    q: "Is my booking confirmed instantly?",
    a: "No. When you book, the request is saved as Pending. The studio host then confirms it. You can follow the status in My Bookings.",
  },
  {
    q: "Can two people book the same hours?",
    a: "Once a host confirms a booking, that time slot is locked and any overlapping request is rejected. Pending requests do not lock the slot.",
  },
  {
    q: "How is the total price calculated?",
    a: "Hourly rate multiplied by the number of hours you choose. The server calculates it, so the number you see at booking is the number we store.",
  },
  {
    q: "Does StudioSpace take payments?",
    a: "Not in this version. The security deposit is shown so you know what the host expects. Payment arrangements are agreed directly with the host.",
  },
  {
    q: "Can I cancel a booking?",
    a: "Yes. You can cancel any Pending booking from My Bookings. The record stays in your history as Cancelled.",
  },
  {
    q: "How do I list my own studio?",
    a: "Create a free account, open Add New Studio, fill in the details and add photos. Your listing appears in Explore Studios right away.",
  },
];

export function Faq() {
  return (
    <section className="container-page pb-6 pt-4" aria-labelledby="faq-title">
      <SectionHeading kicker="FAQ" title="Questions creators ask us" />
      <Accordion
        type="single"
        collapsible
        className="mx-auto max-w-3xl rounded-2xl border bg-card px-6"
      >
        {FAQS.map((f, i) => (
          <AccordionItem key={f.q} value={`item-${i}`}>
            <AccordionTrigger className="text-left text-base font-medium">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
