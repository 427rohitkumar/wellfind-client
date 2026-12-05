import { KidsEnquiryForm } from "./KidsEnquiryForm";

interface KidsEnquiryHandoverProps {
  studentClass: string;
  initialLocality?: string;
  onBackToClass: (studentClass: string) => void;
  onClose?: () => void;
}

/** Shown inside the academic enquiry forms once Nursery, LKG or UKG is chosen. */
export function KidsEnquiryHandover({ studentClass, ...props }: KidsEnquiryHandoverProps) {
  return (
    <div className="rounded-[2rem] bg-[#FFF9F0] p-3 sm:p-5">
      <div className="px-2 pb-4 pt-2 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0F6F63]">Wellfind Kids · {studentClass}</p>
        <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-[#101D36] sm:text-3xl">Apne bachche ke liye enquiry</h3>
      </div>
      <KidsEnquiryForm initialClass={studentClass} {...props} />
    </div>
  );
}
