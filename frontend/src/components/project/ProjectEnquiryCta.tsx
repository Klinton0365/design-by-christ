"use client";

import { useState } from "react";
import Button from "@/components/Button";
import Modal from "@/components/ui/Modal";
import EnquiryForm from "@/components/forms/EnquiryForm";
import AnimatedText from "@/components/AnimatedText";

export default function ProjectEnquiryCta({ projectTitle }: { projectTitle: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="glow-gold mt-10 flex flex-col items-center gap-7 rounded-[34px] bg-dark px-5 py-12 text-center sm:mt-14 sm:rounded-[50px] sm:px-12 sm:py-16 lg:rounded-[70px] lg:px-24 lg:py-20">
      <div className="flex flex-col items-center gap-3">
        <AnimatedText as="h2" className="font-heading text-[clamp(2rem,6vw,3.125rem)] leading-tight text-white">
          Love what you see?
        </AnimatedText>
        <AnimatedText as="p" className="max-w-[450px] font-body text-[16px] text-white sm:text-[20px] lg:text-[22px]">
          Let&apos;s talk about bringing this feeling into your own space.
        </AnimatedText>
      </div>

      <Button variant="gold" onClick={() => setOpen(true)}>
        Enquire About This Project
      </Button>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="enquiry-modal-title">
        <EnquiryForm onClose={() => setOpen(false)} heading={`Interested in ${projectTitle}?`} />
      </Modal>
    </div>
  );
}
