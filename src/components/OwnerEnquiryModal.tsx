import type { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  AlertCircle,
  Loader2,
  LogIn,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { BRAND } from '../data/propertyData';
import {
  db,
  handleFirestoreError,
  OperationType,
  signInOwnerWithGoogle,
  signOutOwner,
  subscribeToAuth,
} from '../lib/firebase';

type EnquiryStatus = 'new' | 'reviewed' | 'contacted' | 'archived';

interface EnquiryRecord {
  id: string;
  fullName: string;
  phoneNumber: string;
  emailAddress?: string;
  propertyOfInterest: string;
  subject: string;
  message: string;
  submissionDate: string;
  status: EnquiryStatus;
  createdAt?: Timestamp | null;
}

interface OwnerEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function OwnerEnquiryModal({ isOpen, onClose }: OwnerEnquiryModalProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | EnquiryStatus>('all');
  const [loading, setLoading] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuth((nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadEnquiries = useCallback(async () => {
    if (!authReady || !user) return;
    setLoading(true);
    setErrorMsg(null);
    const path = 'property_enquiries';
    try {
      const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(50));
      const snap = await getDocs(q);
      const records: EnquiryRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          fullName: String(data.fullName ?? ''),
          phoneNumber: String(data.phoneNumber ?? ''),
          emailAddress: typeof data.emailAddress === 'string' ? data.emailAddress : undefined,
          propertyOfInterest: String(data.propertyOfInterest ?? ''),
          subject: String(data.subject ?? ''),
          message: String(data.message ?? ''),
          submissionDate: String(data.submissionDate ?? ''),
          status: (data.status as EnquiryStatus) || 'new',
          createdAt: (data.createdAt as Timestamp | null) ?? null,
        };
      });
      setEnquiries(records);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (structuredErr) {
        const msg = structuredErr instanceof Error ? structuredErr.message : String(err);
        if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
          setErrorMsg(
            'Access restricted: signed-in account is not authorized as the Havila Consultant owner/admin.',
          );
        } else {
          setErrorMsg('Failed to load enquiries from Firestore. Please try again.');
        }
      }
    } finally {
      setLoading(false);
    }
  }, [authReady, user]);

  useEffect(() => {
    if (isOpen && authReady && user) {
      void loadEnquiries();
    }
  }, [isOpen, authReady, user, loadEnquiries]);

  const handleSignIn = async () => {
    setAuthLoading(true);
    setErrorMsg(null);
    try {
      await signInOwnerWithGoogle();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleStatusUpdate = async (enquiryId: string, nextStatus: EnquiryStatus) => {
    setUpdatingId(enquiryId);
    setErrorMsg(null);
    const path = `property_enquiries/${enquiryId}`;
    try {
      await updateDoc(doc(db, 'property_enquiries', enquiryId), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) =>
        prev.map((item) => (item.id === enquiryId ? { ...item, status: nextStatus } : item)),
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, path);
      } catch {
        setErrorMsg('Unable to update enquiry status. Ensure you are signed in as an authorized owner.');
      }
    } finally {
      setUpdatingId(null);
    }
  };

  if (!isOpen) return null;

  const filtered =
    statusFilter === 'all' ? enquiries : enquiries.filter((item) => item.status === statusFilter);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Owner Enquiry Portal"
      onClick={onClose}
    >
      <div
        className="bg-[#F8F8F2] text-[#202820] w-full max-w-4xl max-h-[88vh] rounded-2xl overflow-hidden shadow-2xl border border-[#064B36]/20 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#064B36] text-white px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#F4B900] shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-semibold text-white">
                Havila Consultant · Owner Enquiry Portal
              </h2>
              <p className="text-xs text-[#F8F8F2]/75">
                Review and manage property enquiries stored in Firestore
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
            aria-label="Close Owner Enquiry Portal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          <div className="bg-white border border-[#075B40]/20 rounded-xl p-4 text-xs text-[#202820]/85 leading-relaxed">
            <p className="font-semibold text-[#064B36] mb-1">
              Formspree &amp; Firestore Delivery Active
            </p>
            <p>
              All submitted contact enquiries are sent directly to your Formspree inbox and backed up in Firestore (
              <code className="font-mono">property_enquiries</code>).
            </p>
          </div>

          {!authReady ? (
            <div className="py-12 flex items-center justify-center gap-2 text-sm text-[#064B36]">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Checking authentication...</span>
            </div>
          ) : !user ? (
            <div className="bg-white border border-[#064B36]/12 rounded-xl p-8 text-center max-w-md mx-auto">
              <h3 className="font-display text-xl font-semibold text-[#064B36] mb-2">
                Owner Sign-In Required
              </h3>
              <p className="text-sm text-[#202820]/75 mb-6 leading-relaxed">
                Buyer contact information is protected. Sign in with the authorized Havila Consultant owner Google
                account to review enquiries.
              </p>
              <button
                type="button"
                onClick={handleSignIn}
                disabled={authLoading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#064B36] hover:bg-[#075B40] text-white text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer"
              >
                {authLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogIn className="w-4 h-4 text-[#F4B900]" />
                )}
                <span>Sign In with Google</span>
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-[#064B36]/12 rounded-xl p-4">
                <div className="text-xs sm:text-sm">
                  <span className="text-[#202820]/65">Signed in as </span>
                  <span className="font-semibold text-[#064B36]">{user.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => void loadEnquiries()}
                    disabled={loading}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#064B36]/20 text-xs font-semibold text-[#064B36] hover:bg-[#F8F8F2] cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => void signOutOwner()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#064B36]/8 text-xs font-semibold text-[#064B36] hover:bg-[#064B36]/15 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {errorMsg ? (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-2.5 text-sm text-red-800">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-[#064B36]/12 rounded-lg w-fit">
                {(['all', 'new', 'reviewed', 'contacted', 'archived'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setStatusFilter(tab)}
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer ${
                      statusFilter === tab
                        ? 'bg-[#064B36] text-white'
                        : 'text-[#202820]/75 hover:text-[#064B36]'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {loading ? (
                <div className="py-10 flex items-center justify-center gap-2 text-sm text-[#064B36]">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Loading enquiries...</span>
                </div>
              ) : filtered.length === 0 ? (
                <div className="bg-white border border-[#064B36]/10 rounded-xl p-8 text-center text-sm text-[#202820]/70">
                  No enquiries found for this filter.
                </div>
              ) : (
                <div className="space-y-4">
                  {filtered.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-[#064B36]/12 rounded-xl p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#202820]/65 mb-1">
                            <span className="font-mono">{item.id}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{item.submissionDate}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#075B40] uppercase">{item.status}</span>
                          </div>
                          <h4 className="font-display text-lg font-semibold text-[#064B36]">
                            {item.subject}
                          </h4>
                          <p className="text-xs font-medium text-[#075B40]">{item.propertyOfInterest}</p>
                        </div>

                        <select
                          aria-label={`Update status for ${item.fullName}`}
                          value={item.status}
                          disabled={updatingId === item.id}
                          onChange={(e) =>
                            void handleStatusUpdate(item.id, e.target.value as EnquiryStatus)
                          }
                          className="px-3 py-1.5 rounded-lg border border-[#064B36]/20 bg-[#F8F8F2] text-xs font-semibold text-[#064B36]"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="contacted">Contacted</option>
                          <option value="archived">Archived</option>
                        </select>
                      </div>

                      <p className="text-sm text-[#202820]/85 whitespace-pre-wrap leading-relaxed bg-[#F8F8F2] p-3.5 rounded-lg">
                        {item.message}
                      </p>

                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#202820]/80 pt-1">
                        <span className="font-semibold text-[#064B36]">{item.fullName}</span>
                        <a
                          href={`tel:${item.phoneNumber}`}
                          className="inline-flex items-center gap-1 text-[#075B40] hover:underline tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>{item.phoneNumber}</span>
                        </a>
                        {item.emailAddress ? (
                          <a
                            href={`mailto:${item.emailAddress}`}
                            className="inline-flex items-center gap-1 text-[#075B40] hover:underline"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>{item.emailAddress}</span>
                          </a>
                        ) : null}
                        <a
                          href={`${BRAND.whatsappUrl}?text=${encodeURIComponent(
                            `Hello ${item.fullName}, thank you for contacting Havila Consultant regarding ${item.propertyOfInterest}.`,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#075B40] font-semibold hover:underline"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>Reply on WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
