"use client";

import { useState, type FormEvent } from "react";
import { CONTACTS } from "@/lib/site";

type ContactFormProps = {
  supportEmail?: string;
  nameLabel?: string;
  emailLabel?: string;
  topicLabel?: string;
  messageLabel?: string;
  submitLabel?: string;
  successNote?: string;
};

type FormValues = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

type FormErrors = Partial<Record<"name" | "email" | "message", string>>;

const TOPICS = [
  { value: "membership", label: "Membership" },
  { value: "adventures", label: "Adventures" },
  { value: "partnerships", label: "Partnerships" },
  { value: "support", label: "App support" },
  { value: "other", label: "Other" },
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (values: FormValues): FormErrors => {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters.";
  }
  return errors;
};

export const ContactForm = ({
  supportEmail = CONTACTS.supportEmail,
  nameLabel = "Name",
  emailLabel = "Email",
  topicLabel = "Topic",
  messageLabel = "Message",
  submitLabel = "Open email draft",
  successNote = "Your email client should open a draft. If nothing opened, email us directly — this site does not claim a message was delivered until you send it.",
}: ContactFormProps): React.ReactElement => {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    topic: "membership",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [openedMail, setOpenedMail] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const selectedTopicLabel =
      TOPICS.find((item) => item.value === values.topic)?.label || values.topic;
    const subject = `Keepers website: ${selectedTopicLabel}`;
    const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
    const href = `mailto:${supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setOpenedMail(true);
  };

  const field =
    "mt-2 block w-full border border-[var(--keepers-line)] bg-keepers-black px-4 py-3 text-keepers-ivory placeholder:text-keepers-stone";

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div>
        <label htmlFor="contact-name" className="eyebrow">
          {nameLabel}
        </label>
        <input
          id="contact-name"
          className={field}
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          autoComplete="name"
          required
        />
        {errors.name ? (
          <p className="mt-2 text-sm text-keepers-orange">{errors.name}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-email" className="eyebrow">
          {emailLabel}
        </label>
        <input
          id="contact-email"
          type="email"
          className={field}
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          autoComplete="email"
          required
        />
        {errors.email ? (
          <p className="mt-2 text-sm text-keepers-orange">{errors.email}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-topic" className="eyebrow">
          {topicLabel}
        </label>
        <select
          id="contact-topic"
          className={field}
          value={values.topic}
          onChange={(e) => setValues((v) => ({ ...v, topic: e.target.value }))}
        >
          {TOPICS.map((topic) => (
            <option key={topic.value} value={topic.value}>
              {topic.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="contact-message" className="eyebrow">
          {messageLabel}
        </label>
        <textarea
          id="contact-message"
          className={`${field} min-h-36`}
          value={values.message}
          onChange={(e) =>
            setValues((v) => ({ ...v, message: e.target.value }))
          }
          required
        />
        {errors.message ? (
          <p className="mt-2 text-sm text-keepers-orange">{errors.message}</p>
        ) : null}
      </div>

      <button
        type="submit"
        className="bg-keepers-orange px-6 py-3 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-keepers-black"
      >
        {submitLabel}
      </button>

      {openedMail ? (
        <p className="text-sm text-keepers-greige">
          {successNote} {supportEmail}
        </p>
      ) : null}
    </form>
  );
};

export default ContactForm;
