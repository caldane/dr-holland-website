import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Holland's Veterinary Referral Hospital, including hours, referral requirements, appointment preparation, and costs.",
};

export default function FAQsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
