import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { postJson } from "../lib/api";
import { fadeUp } from "../lib/motion";

type FormState = {
  fullName: string;
  email: string;
  requestType: string;
  details: string;
  confirmDeletion: boolean;
};

const initialState: FormState = {
  fullName: "",
  email: "",
  requestType: "",
  details: "",
  confirmDeletion: false
};

export function DeleteUserDataPage() {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState("");
  const [submittedRequestId, setSubmittedRequestId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setSubmittedRequestId("");

    if (!form.fullName.trim() || !form.email.trim() || !form.requestType.trim()) {
      setError("Please fill in your full name, email address, and data deletion request type.");
      return;
    }

    if (!form.confirmDeletion) {
      setError("Please confirm that you want to request user data deletion.");
      return;
    }

    try {
      setSubmitting(true);
      const result = await postJson<{ id: string; status: string; requestedAt: string }>(
        "/auth/delete-account-request",
        {
          fullName: form.fullName,
          email: form.email,
          reason: `delete-user-data:${form.requestType}`,
          details: form.details
            ? `Request type: ${form.requestType}\n\n${form.details}`
            : `Request type: ${form.requestType}`
        }
      );

      setSubmittedRequestId(result.id);
      setForm(initialState);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to submit user data deletion request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-hero-mesh text-ink">
      <div className="mx-auto max-w-5xl px-6 pb-20 pt-8 sm:px-8 lg:px-10">
        <SiteHeader deleteAccount />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-14"
        >
          <div className="inline-flex rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-ember shadow-sm backdrop-blur">
            Delete User Data
          </div>
          <h2 className="mt-6 max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Request deletion of your Migrant Life user data.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/72">
            Use this page to request deletion of personal data linked to your Migrant Life account. Submit the same
            email address you use in the app so the admin team can verify and process the request correctly.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.4 }}
            className="rounded-[2rem] border border-ink/10 bg-white/85 p-7 shadow-float backdrop-blur"
          >
            <h3 className="text-2xl font-extrabold">Before you continue</h3>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-7 text-ink/70">
              <li>This request is for user data deletion related to the Migrant Life app and connected services.</li>
              <li>Some records may still need to be kept for legal, fraud prevention, security, or compliance reasons.</li>
              <li>Use the account email that matches your app profile to avoid delays in verification.</li>
            </ul>
          </motion.div>

          <motion.form
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            transition={{ duration: 0.4, delay: 0.05 }}
            onSubmit={(event) => {
              void handleSubmit(event);
            }}
            className="rounded-[2rem] border border-ink/10 bg-white/90 p-7 shadow-float backdrop-blur"
          >
            <div className="grid gap-5">
              <label className="grid gap-2">
                <span className="text-sm font-bold uppercase tracking-[0.18em] text-ink/55">Full name</span>
                <input
                  value={form.fullName}
                  onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))}
                  className="h-14 rounded-2xl border border-ink/10 bg-transparent px-4 text-base outline-none transition focus:border-tide"
                  placeholder="Enter your full name"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-bold uppercase tracking-[0.18em] text-ink/55">Email address</span>
                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  className="h-14 rounded-2xl border border-ink/10 bg-transparent px-4 text-base outline-none transition focus:border-tide"
                  placeholder="Enter the email linked to your account"
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-bold uppercase tracking-[0.18em] text-ink/55">Request type</span>
                <select
                  value={form.requestType}
                  onChange={(event) => setForm((current) => ({ ...current, requestType: event.target.value }))}
                  className="h-14 rounded-2xl border border-ink/10 bg-transparent px-4 text-base outline-none transition focus:border-tide"
                >
                  <option value="">Select a request type</option>
                  <option value="delete-app-profile">Delete app profile data</option>
                  <option value="delete-reminders">Delete reminders and calendar data</option>
                  <option value="delete-service-history">Delete service-related personal data</option>
                  <option value="delete-all-eligible-data">Delete all eligible personal data</option>
                  <option value="other">Other</option>
                </select>
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-bold uppercase tracking-[0.18em] text-ink/55">Additional details</span>
                <textarea
                  value={form.details}
                  onChange={(event) => setForm((current) => ({ ...current, details: event.target.value }))}
                  rows={5}
                  className="rounded-2xl border border-ink/10 bg-transparent px-4 py-4 text-base outline-none transition focus:border-tide"
                  placeholder="Add any details that help identify the data you want removed"
                />
              </label>

              <label className="flex items-start gap-3 rounded-2xl border border-ink/10 bg-[#fff8ef] px-4 py-4">
                <input
                  type="checkbox"
                  checked={form.confirmDeletion}
                  onChange={(event) =>
                    setForm((current) => ({ ...current, confirmDeletion: event.target.checked }))
                  }
                  className="mt-1 h-4 w-4"
                />
                <span className="text-sm leading-6 text-ink/75">
                  I confirm that I want to request deletion of my Migrant Life user data and understand that some data
                  may need to be retained where required by law or for legitimate operational reasons.
                </span>
              </label>

              {error ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {error}
                </div>
              ) : null}

              {submittedRequestId ? (
                <div className="rounded-2xl border border-pine/20 bg-pine/10 px-4 py-4 text-sm leading-6 text-pine">
                  Your user data deletion request was submitted successfully. Request ID: <strong>{submittedRequestId}</strong>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="rounded-[1.4rem] bg-ember px-6 py-4 text-base font-extrabold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? "Submitting..." : "Submit user data deletion request"}
              </button>
            </div>
          </motion.form>
        </div>

        <SiteFooter />
      </div>
    </div>
  );
}
