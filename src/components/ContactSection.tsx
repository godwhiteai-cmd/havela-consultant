import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  Facebook,
  Instagram,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  BRAND,
  ENQUIRY_VALIDATION,
  PROPERTY_INTEREST_OPTIONS,
  type PropertyInterestOption,
} from '../data/propertyData';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

interface ContactSectionProps {
  selectedProperty: PropertyInterestOption;
  onPropertyChange: (value: PropertyInterestOption) => void;
  preFilledSubject: string;
}

interface FormValues {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  propertyOfInterest: PropertyInterestOption;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  emailAddress?: string;
  propertyOfInterest?: string;
  subject?: string;
  message?: string;
}

interface SubmissionReceipt {
  referenceId: string;
  submissionDate: string;
  emailNotificationSent: boolean;
  emailNotificationConfigured: boolean;
  snapshot: FormValues;
}

function createSafeEnquiryId(): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `enq_${Date.now()}_${rand}`;
}

function buildWhatsAppFallbackUrl(values: FormValues): string {
  const lines = [
    'Hello Havila Consultant,',
    '',
    `Name: ${values.fullName.trim() || 'Prospective Buyer'}`,
    `Phone: ${values.phoneNumber.trim() || 'Not specified'}`,
    values.emailAddress.trim() ? `Email: ${values.emailAddress.trim()}` : null,
    `Property of Interest: ${values.propertyOfInterest}`,
    `Subject: ${values.subject.trim() || 'Property Enquiry'}`,
    '',
    values.message.trim() || 'I would like more information about your property offerings.',
  ].filter((line): line is string => line !== null);

  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
}

async function saveEnquiryToFirestore(enquiryId: string, values: FormValues, submissionDate: string) {
  const path = `property_enquiries/${enquiryId}`;
  const payload: Record<string, unknown> = {
    fullName: values.fullName.trim().slice(0, ENQUIRY_VALIDATION.fullNameMax),
    phoneNumber: values.phoneNumber.trim().slice(0, ENQUIRY_VALIDATION.phoneMax),
    propertyOfInterest: values.propertyOfInterest,
    subject: values.subject.trim().slice(0, ENQUIRY_VALIDATION.subjectMax),
    message: values.message.trim().slice(0, ENQUIRY_VALIDATION.messageMax),
    submissionDate,
    status: 'new',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const trimmedEmail = values.emailAddress.trim();
  if (trimmedEmail.length > 0) {
    payload.emailAddress = trimmedEmail.slice(0, ENQUIRY_VALIDATION.emailMax);
  }

  try {
    await setDoc(doc(db, 'property_enquiries', enquiryId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

async function sendEnquiryToFormspree(
  enquiryId: string,
  values: FormValues,
  submissionDate: string,
): Promise<void> {
  const trimmedEmail = values.emailAddress.trim();
  const payload: Record<string, string> = {
    referenceId: enquiryId,
    fullName: values.fullName.trim().slice(0, ENQUIRY_VALIDATION.fullNameMax),
    phoneNumber: values.phoneNumber.trim().slice(0, ENQUIRY_VALIDATION.phoneMax),
    propertyOfInterest: values.propertyOfInterest,
    subject: values.subject.trim().slice(0, ENQUIRY_VALIDATION.subjectMax),
    _subject: `Havila Consultant Enquiry: ${values.subject.trim().slice(0, ENQUIRY_VALIDATION.subjectMax)}`,
    message: values.message.trim().slice(0, ENQUIRY_VALIDATION.messageMax),
    submissionDate,
  };

  if (trimmedEmail.length > 0) {
    payload.email = trimmedEmail.slice(0, ENQUIRY_VALIDATION.emailMax);
    payload._replyto = trimmedEmail.slice(0, ENQUIRY_VALIDATION.emailMax);
  }

  const response = await fetch(BRAND.formspreeEndpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorDetail = `Formspree returned status ${response.status}.`;
    try {
      const errBody = (await response.json()) as {
        error?: string;
        errors?: Array<{ message?: string }>;
      };
      if (errBody.errors?.length) {
        errorDetail = errBody.errors.map((item) => item.message).filter(Boolean).join(', ');
      } else if (errBody.error) {
        errorDetail = errBody.error;
      }
    } catch {
      // Keep status message fallback
    }
    throw new Error(errorDetail);
  }
}

export function ContactSection({
  selectedProperty,
  onPropertyChange,
  preFilledSubject,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phoneNumber: '',
    emailAddress: '',
    propertyOfInterest: selectedProperty,
    subject: preFilledSubject,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const lastSubmittedSignatureRef = useRef<string | null>(null);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      propertyOfInterest: selectedProperty,
      subject: prev.subject.trim() === '' && preFilledSubject ? preFilledSubject : prev.subject,
    }));
  }, [selectedProperty, preFilledSubject]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = form.fullName.trim();
    const phone = form.phoneNumber.trim();
    const email = form.emailAddress.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (name.length < ENQUIRY_VALIDATION.fullNameMin) {
      nextErrors.fullName = 'Full name must be at least 2 characters.';
    } else if (name.length > ENQUIRY_VALIDATION.fullNameMax) {
      nextErrors.fullName = `Full name cannot exceed ${ENQUIRY_VALIDATION.fullNameMax} characters.`;
    }

    if (!phone) {
      nextErrors.phoneNumber = 'Please enter your phone number.';
    } else if (!ENQUIRY_VALIDATION.phonePattern.test(phone)) {
      nextErrors.phoneNumber = 'Enter a valid phone number (digits, spaces, +, or dashes).';
    }

    if (email && !ENQUIRY_VALIDATION.emailPattern.test(email)) {
      nextErrors.emailAddress = 'Please enter a valid email address or leave this field blank.';
    } else if (email.length > ENQUIRY_VALIDATION.emailMax) {
      nextErrors.emailAddress = `Email cannot exceed ${ENQUIRY_VALIDATION.emailMax} characters.`;
    }

    if (!PROPERTY_INTEREST_OPTIONS.includes(form.propertyOfInterest)) {
      nextErrors.propertyOfInterest = 'Please select a valid property of interest.';
    }

    if (!subject) {
      nextErrors.subject = 'Please provide a subject for your enquiry.';
    } else if (subject.length < ENQUIRY_VALIDATION.subjectMin) {
      nextErrors.subject = 'Subject must be at least 2 characters.';
    } else if (subject.length > ENQUIRY_VALIDATION.subjectMax) {
      nextErrors.subject = `Subject cannot exceed ${ENQUIRY_VALIDATION.subjectMax} characters.`;
    }

    if (!message) {
      nextErrors.message = 'Please enter your enquiry message.';
    } else if (message.length < ENQUIRY_VALIDATION.messageMin) {
      nextErrors.message = 'Message must be at least 5 characters.';
    } else if (message.length > ENQUIRY_VALIDATION.messageMax) {
      nextErrors.message = `Message cannot exceed ${ENQUIRY_VALIDATION.messageMax} characters.`;
    }

    return nextErrors;
  };

  const handleFieldChange = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'propertyOfInterest') {
      onPropertyChange(value as PropertyInterestOption);
    }
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const signature = JSON.stringify({
      fullName: values.fullName.trim(),
      phoneNumber: values.phoneNumber.trim(),
      emailAddress: values.emailAddress.trim(),
      propertyOfInterest: values.propertyOfInterest,
      subject: values.subject.trim(),
      message: values.message.trim(),
    });

    if (lastSubmittedSignatureRef.current === signature) {
      setSubmitError('This exact enquiry was just submitted. Please modify your message before sending again.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);
    setReceipt(null);

    const enquiryId = createSafeEnquiryId();
    const submissionDate = new Date().toISOString().slice(0, 10);

    try {
      const [formspreeResult, firestoreResult] = await Promise.allSettled([
        sendEnquiryToFormspree(enquiryId, values, submissionDate),
        saveEnquiryToFirestore(enquiryId, values, submissionDate),
      ]);

      const formspreeSucceeded = formspreeResult.status === 'fulfilled';
      const firestoreSucceeded = firestoreResult.status === 'fulfilled';

      if (!formspreeSucceeded) {
        const reason =
          formspreeResult.reason instanceof Error
            ? formspreeResult.reason.message
            : 'Unable to deliver enquiry to Formspree.';
        throw new Error(reason);
      }

      if (!firestoreSucceeded) {
        console.warn('Firestore backup save did not complete:', firestoreResult.reason);
      }

      lastSubmittedSignatureRef.current = signature;

      const submittedSnapshot = { ...values };
      setReceipt({
        referenceId: enquiryId,
        submissionDate,
        emailNotificationSent: true,
        emailNotificationConfigured: true,
        snapshot: submittedSnapshot,
      });

      setValues({
        fullName: '',
        phoneNumber: '',
        emailAddress: '',
        propertyOfInterest: selectedProperty,
        subject: '',
        message: '',
      });
    } catch (err) {
      let readableError = 'Unable to send your enquiry right now.';
      if (err instanceof Error) {
        try {
          const parsed = JSON.parse(err.message) as { error?: string };
          if (parsed.error) {
            readableError = `Enquiry delivery failed: ${parsed.error}`;
          }
        } catch {
          if (err.message) readableError = err.message;
        }
      }
      setSubmitError(readableError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white border-t border-[#064B36]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#075B40] mb-3">
                Contact Havila Consultant
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#064B36] tracking-tight text-balance mb-4">
                Let&apos;s Help You Find Your Dream Property.
              </h2>
              <p className="text-base text-[#202820]/80 leading-relaxed">
                Interested in Green Real Estate or want to learn more about our property investment opportunities?
                Send us a message and our team will get back to you.
              </p>
            </div>

            <div className="bg-[#F8F8F2] border border-[#064B36]/12 rounded-2xl p-6 sm:p-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#075B40] mb-1">
                  Company
                </p>
                <p className="font-display text-xl font-semibold text-[#064B36]">{BRAND.companyName}</p>
                <p className="text-sm text-[#202820]/75 italic mt-0.5">&ldquo;{BRAND.tagline}&rdquo;</p>
              </div>

              <div className="border-t border-[#064B36]/10 pt-5 space-y-4">
                <a
                  href={BRAND.phoneHref}
                  className="flex items-start gap-3.5 group focus-visible:outline-2 focus-visible:outline-[#075B40] rounded-md"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#064B36] flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-[#F4B900]" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-[#202820]/65">Phone Number</span>
                    <span className="block text-base font-semibold text-[#064B36] group-hover:text-[#075B40] tabular-nums">
                      {BRAND.phoneDisplay}
                    </span>
                  </span>
                </a>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-[#064B36] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-[#F4B900]" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-[#202820]/65">Property Location</span>
                    <span className="block text-sm font-semibold text-[#064B36]">{BRAND.location}</span>
                  </span>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-[#064B36] flex items-center justify-center shrink-0">
                    <Instagram className="w-4 h-4 text-[#F4B900]" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-[#202820]/65">
                      Social Media (Facebook &amp; Instagram)
                    </span>
                    <span className="flex flex-wrap items-center gap-3 mt-0.5">
                      <a
                        href={BRAND.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064B36] hover:text-[#075B40] underline decoration-[#F4B900] underline-offset-4"
                      >
                        <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{BRAND.socialHandle}</span>
                      </a>
                      <span aria-hidden="true" className="text-[#202820]/40">
                        ·
                      </span>
                      <a
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064B36] hover:text-[#075B40] underline decoration-[#F4B900] underline-offset-4"
                      >
                        <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{BRAND.socialHandle}</span>
                      </a>
                    </span>
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={BRAND.whatsappFloatingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#075B40] hover:bg-[#064B36] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064B36]"
                >
                  <MessageCircle className="w-4 h-4 text-[#F4B900]" aria-hidden="true" />
                  <span>CHAT WITH US ON WHATSAPP</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Firestore Contact Form */}
          <motion.div
            id="enquiry-form"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 scroll-mt-24"
          >
            <div className="bg-[#F8F8F2] border border-[#064B36]/12 rounded-2xl p-6 sm:p-9">
              <h3 className="font-display text-2xl font-semibold text-[#064B36] mb-2">
                Send Us a Property Enquiry
              </h3>
              <p className="text-sm text-[#202820]/75 mb-7">
                Complete the form below and your enquiry will be securely recorded for our advisory team.
              </p>

              {/* Verified Success Banner */}
              <AnimatePresence>
                {receipt ? (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    role="status"
                    className="mb-6 bg-white border border-[#075B40]/30 rounded-xl p-5 space-y-3"
                  >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#075B40] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#064B36]">
                        Enquiry Received &amp; Saved Successfully
                      </p>
                      <p className="text-xs sm:text-sm text-[#202820]/80 mt-1 leading-relaxed">
                        Thank you, <span className="font-semibold">{receipt.snapshot.fullName}</span>. Your
                        enquiry for <span className="font-semibold">{receipt.snapshot.propertyOfInterest}</span>{' '}
                        has been stored for review by Havila Consultant.
                      </p>
                      <p className="text-xs text-[#202820]/65 mt-2 tabular-nums">
                        Reference ID: <span className="font-mono">{receipt.referenceId}</span> · Date:{' '}
                        {receipt.submissionDate}
                      </p>
                      {!receipt.emailNotificationSent ? (
                        <p className="text-xs text-[#202820]/70 mt-2">
                          For immediate live response, you can also forward this enquiry directly on WhatsApp:
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1 pl-8">
                    <a
                      href={buildWhatsAppFallbackUrl(receipt.snapshot)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#075B40] hover:bg-[#064B36] text-white text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#F4B900]" aria-hidden="true" />
                      <span>Send Copy via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setReceipt(null)}
                      className="px-4 py-2 rounded-lg border border-[#064B36]/20 text-xs font-semibold text-[#064B36] hover:bg-[#F8F8F2] transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </motion.div>
              ) : null}
              </AnimatePresence>

              {/* Honest Error Banner + WhatsApp Fallback */}
              <AnimatePresence>
                {submitError ? (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    role="alert"
                    className="mb-6 bg-red-50 border border-red-200 rounded-xl p-5 space-y-3"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-red-900">Unable to Submit Enquiry Online</p>
                        <p className="text-xs sm:text-sm text-red-800 mt-1 leading-relaxed">{submitError}</p>
                        <p className="text-xs text-red-800/90 mt-2">
                          Use the button below to send your completed enquiry details directly to Havila Consultant via
                          WhatsApp without losing what you wrote.
                        </p>
                      </div>
                    </div>
                    <div className="pl-8">
                      <a
                        href={buildWhatsAppFallbackUrl(values)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#064B36] hover:bg-[#075B40] text-white text-xs font-bold tracking-wider uppercase transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#F4B900]" aria-hidden="true" />
                        <span>Send Enquiry via WhatsApp Fallback</span>
                      </a>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-[#064B36] mb-2">
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      maxLength={ENQUIRY_VALIDATION.fullNameMax}
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="Enter your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#202820] placeholder:text-[#202820]/45 focus:outline-none focus:ring-2 focus:ring-[#075B40]/30 ${
                        errors.fullName ? 'border-red-600' : 'border-[#064B36]/20 focus:border-[#075B40]'
                      }`}
                    />
                    {errors.fullName ? (
                      <p id="fullName-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.fullName}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="phoneNumber" className="block text-xs font-semibold uppercase tracking-wider text-[#064B36] mb-2">
                      Phone Number <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="phoneNumber"
                      name="phoneNumber"
                      type="tel"
                      required
                      maxLength={ENQUIRY_VALIDATION.phoneMax}
                      value={values.phoneNumber}
                      onChange={(e) => handleFieldChange('phoneNumber', e.target.value)}
                      placeholder="e.g. 07069254293"
                      aria-invalid={Boolean(errors.phoneNumber)}
                      aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
                      className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#202820] placeholder:text-[#202820]/45 focus:outline-none focus:ring-2 focus:ring-[#075B40]/30 ${
                        errors.phoneNumber ? 'border-red-600' : 'border-[#064B36]/20 focus:border-[#075B40]'
                      }`}
                    />
                    {errors.phoneNumber ? (
                      <p id="phoneNumber-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.phoneNumber}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="emailAddress" className="block text-xs font-semibold uppercase tracking-wider text-[#064B36] mb-2">
                      Email Address <span className="text-[#202820]/50 font-normal normal-case">(Optional)</span>
                    </label>
                    <input
                      id="emailAddress"
                      name="emailAddress"
                      type="email"
                      maxLength={ENQUIRY_VALIDATION.emailMax}
                      value={values.emailAddress}
                      onChange={(e) => handleFieldChange('emailAddress', e.target.value)}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(errors.emailAddress)}
                      aria-describedby={errors.emailAddress ? 'emailAddress-error' : undefined}
                      className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#202820] placeholder:text-[#202820]/45 focus:outline-none focus:ring-2 focus:ring-[#075B40]/30 ${
                        errors.emailAddress ? 'border-red-600' : 'border-[#064B36]/20 focus:border-[#075B40]'
                      }`}
                    />
                    {errors.emailAddress ? (
                      <p id="emailAddress-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.emailAddress}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="propertyOfInterest" className="block text-xs font-semibold uppercase tracking-wider text-[#064B36] mb-2">
                      Property of Interest
                    </label>
                    <select
                      id="propertyOfInterest"
                      name="propertyOfInterest"
                      value={values.propertyOfInterest}
                      onChange={(e) =>
                        handleFieldChange('propertyOfInterest', e.target.value as PropertyInterestOption)
                      }
                      aria-invalid={Boolean(errors.propertyOfInterest)}
                      className="w-full px-4 py-3 rounded-lg bg-white border border-[#064B36]/20 text-sm text-[#202820] focus:outline-none focus:border-[#075B40] focus:ring-2 focus:ring-[#075B40]/30"
                    >
                      {PROPERTY_INTEREST_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-[#064B36] mb-2">
                    Subject <span className="text-red-700">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={ENQUIRY_VALIDATION.subjectMax}
                    value={values.subject}
                    onChange={(e) => handleFieldChange('subject', e.target.value)}
                    placeholder="e.g. Inspection request or payment plan details"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#202820] placeholder:text-[#202820]/45 focus:outline-none focus:ring-2 focus:ring-[#075B40]/30 ${
                      errors.subject ? 'border-red-600' : 'border-[#064B36]/20 focus:border-[#075B40]'
                    }`}
                  />
                  {errors.subject ? (
                    <p id="subject-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[#064B36] mb-2">
                    Message <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    maxLength={ENQUIRY_VALIDATION.messageMax}
                    value={values.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    placeholder="Tell us how we can assist you with Green Real Estate or property investment."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`w-full px-4 py-3 rounded-lg bg-white border text-sm text-[#202820] placeholder:text-[#202820]/45 focus:outline-none focus:ring-2 focus:ring-[#075B40]/30 resize-y ${
                      errors.message ? 'border-red-600' : 'border-[#064B36]/20 focus:border-[#075B40]'
                    }`}
                  />
                  {errors.message ? (
                    <p id="message-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#F4B900] hover:bg-[#DDA700] disabled:opacity-65 text-[#064B36] text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064B36]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>SENDING MESSAGE...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>SEND MESSAGE</span>
                      </>
                    )}
                  </button>

                  <a
                    href={buildWhatsAppFallbackUrl(values)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#075B40] hover:text-[#064B36] underline decoration-[#F4B900] underline-offset-4"
                  >
                    Prefer WhatsApp? Pre-fill message &rarr;
                  </a>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
