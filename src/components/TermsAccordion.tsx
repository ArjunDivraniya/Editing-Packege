import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { FileText } from "lucide-react";

const terms = [
  {
    id: "1",
    title: "Project Timeline",
    content: "Standard turnaround time is 3-5 business days for video editing and 2-3 days for graphic design. Rush delivery available at an additional cost."
  },
  {
    id: "2",
    title: "Revisions Policy",
    content: "Each package includes up to 2 rounds of revisions. Additional revisions may incur extra charges depending on the scope of changes."
  },
  {
    id: "3",
    title: "Payment Terms",
    content: "50% advance payment required before starting the project. Remaining 50% due upon project completion and approval."
  },
  {
    id: "4",
    title: "File Delivery",
    content: "Final files delivered in requested format (MP4, MOV for videos; PNG, JPG, PSD, AI for designs) via Google Drive or WeTransfer."
  },
  {
    id: "5",
    title: "Usage Rights",
    content: "Client receives full commercial usage rights upon final payment. Source files available upon request at additional cost."
  },
  {
    id: "6",
    title: "Cancellation Policy",
    content: "Projects can be cancelled within 24 hours of starting for 50% refund. No refunds after work has been substantially completed."
  }
];

const TermsAccordion = () => {
  return (
    <section className="py-16 px-6 max-w-3xl mx-auto">
      <div className="text-center mb-12 animate-fade-in">
        <div className="inline-flex items-center gap-2 mb-4">
          <FileText className="w-6 h-6 text-primary" />
          <h2 className="text-3xl font-bold font-poppins gradient-text">Terms & Conditions</h2>
        </div>
        <p className="text-muted-foreground font-inter">Everything you need to know before we start</p>
      </div>
      
      <Accordion type="single" collapsible className="space-y-4">
        {terms.map((term, index) => (
          <AccordionItem
            key={term.id}
            value={term.id}
            className="glass rounded-xl px-6 border-border/50 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <AccordionTrigger className="text-left font-poppins font-semibold hover:text-primary transition-colors">
              {term.title}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground font-inter leading-relaxed">
              {term.content}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

export default TermsAccordion;
