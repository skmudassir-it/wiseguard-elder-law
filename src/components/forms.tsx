"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { services } from "@/lib/data";

const baseSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Please share a few details (at least 10 characters)"),
});

const quoteSchema = baseSchema.extend({
  service: z.string().optional(),
});

type QuoteValues = z.infer<typeof quoteSchema>;
type ContactValues = z.infer<typeof baseSchema>;

async function postQuote(values: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch("/api/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success) {
      toast.success("Request received", {
        description:
          "A member of our team will reach out within one business day.",
      });
      return true;
    }
    toast.error("Something went wrong", {
      description: data.message ?? "Please try again or call us directly.",
    });
  } catch {
    toast.error("Network error", {
      description: "Please check your connection and try again.",
    });
  }
  return false;
}

const inputClass = "min-h-11 rounded-xl";
const errorText = "mt-1.5 text-sm text-destructive";

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error && <p className={errorText}>{error}</p>}
    </div>
  );
}

export function QuoteForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { service: "" },
  });

  const onSubmit = async (values: QuoteValues) => {
    setSubmitting(true);
    const ok = await postQuote(values);
    if (ok) reset();
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="qf-name" error={errors.name?.message}>
          <Input
            id="qf-name"
            className={inputClass}
            placeholder="Jane Smith"
            {...register("name")}
            aria-invalid={!!errors.name}
          />
        </Field>
        <Field label="Email" htmlFor="qf-email" error={errors.email?.message}>
          <Input
            id="qf-email"
            type="email"
            className={inputClass}
            placeholder="jane@example.com"
            {...register("email")}
            aria-invalid={!!errors.email}
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone (optional)" htmlFor="qf-phone">
          <Input
            id="qf-phone"
            type="tel"
            className={inputClass}
            placeholder="(555) 000-0000"
            {...register("phone")}
          />
        </Field>
        <div className="space-y-1.5">
          <Label htmlFor="qf-service">Service of interest</Label>
          <Controller
            control={control}
            name="service"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(value) => field.onChange(String(value ?? ""))}
              >
                <SelectTrigger id="qf-service" className="w-full min-h-11 rounded-xl">
                  <SelectValue placeholder="Select a service (optional)" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General inquiry</SelectItem>
                  {services.map((s) => (
                    <SelectItem key={s.slug} value={s.slug}>
                      {s.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>
      </div>
      <Field label="How can we help?" htmlFor="qf-message" error={errors.message?.message}>
        <Textarea
          id="qf-message"
          rows={5}
          className="rounded-xl"
          placeholder="Tell us a little about your family's situation..."
          {...register("message")}
          aria-invalid={!!errors.message}
        />
      </Field>
      <Button
        type="submit"
        disabled={submitting}
        className="bg-gradient-brand w-full border-0 shadow-lg shadow-primary/25 sm:w-auto"
      >
        {submitting ? "Sending…" : "Request a consultation"}
      </Button>
    </form>
  );
}

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(baseSchema),
  });

  const onSubmit = async (values: ContactValues) => {
    setSubmitting(true);
    const ok = await postQuote(values);
    if (ok) reset();
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="cf-name" error={errors.name?.message}>
          <Input
            id="cf-name"
            className={inputClass}
            placeholder="Jane Smith"
            {...register("name")}
            aria-invalid={!!errors.name}
          />
        </Field>
        <Field label="Email" htmlFor="cf-email" error={errors.email?.message}>
          <Input
            id="cf-email"
            type="email"
            className={inputClass}
            placeholder="jane@example.com"
            {...register("email")}
            aria-invalid={!!errors.email}
          />
        </Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone (optional)" htmlFor="cf-phone">
          <Input
            id="cf-phone"
            type="tel"
            className={inputClass}
            placeholder="(555) 000-0000"
            {...register("phone")}
          />
        </Field>
        <Field label="Subject" htmlFor="cf-subject">
          <Input
            id="cf-subject"
            className={inputClass}
            placeholder="General question"
            {...register("subject")}
          />
        </Field>
      </div>
      <Field label="Message" htmlFor="cf-message" error={errors.message?.message}>
        <Textarea
          id="cf-message"
          rows={5}
          className="rounded-xl"
          placeholder="How can we help your family?"
          {...register("message")}
          aria-invalid={!!errors.message}
        />
      </Field>
      <Button
        type="submit"
        disabled={submitting}
        className="bg-gradient-brand w-full border-0 shadow-lg shadow-primary/25 sm:w-auto"
      >
        {submitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
