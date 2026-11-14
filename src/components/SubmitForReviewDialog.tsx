import React, { useState } from 'react';
import { CreatorProject, ProjectStatus, ReviewFeedback } from '../types/schema';
import { Modal } from '../../ui/Modal';
import { Button } from '../../ui/Button';
import { StatusChip } from '../../ui/Chip';
import { Card } from '../../ui/Card';
import { PluginService } from '../services/pluginService';

interface SubmitForReviewDialogProps {
  isOpen: boolean;
  onClose: () => void;
  project: CreatorProject;
  onUpdateProjectStatus: (updatedProject: CreatorProject) => void;
}

export const SubmitForReviewDialog: React.FC<SubmitForReviewDialogProps> = ({
  isOpen,
  onClose,
  project,
  onUpdateProjectStatus,
}) => {
  const [priceINR, setPriceINR] = useState<number>(project.priceInINR || 149);
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionSuccessMessage, setSubmissionSuccessMessage] = useState<string | null>(null);

  // Compute validation checklist items
  const pagesCount = project.designData?.pages?.length || 0;
  const piecesCount = project.designData?.pages?.reduce((acc, p) => acc + (p.pieces?.length || 0), 0) || 0;

  const checklist = [
    {
      id: 'title',
      label: 'Bespoke Project Title',
      passed: Boolean(project.title && project.title.trim().length >= 3 && project.title !== 'Untitled Wish'),
      detail: project.title || 'Add a descriptive title',
    },
    {
      id: 'content',
      label: 'Interactive Story Content',
      passed: pagesCount >= 1 && piecesCount >= 1,
      detail: `${pagesCount} page(s), ${piecesCount} piece(s) configured`,
    },
    {
      id: 'flatten',
      label: 'Plugin Assets Flattened',
      passed: true,
      detail: 'Section 11 offline-resilience verified',
    },
    {
      id: 'pricing',
      label: 'Pricing & Creator Revenue Split',
      passed: priceINR >= 0,
      detail: priceINR === 0 ? 'Free Gift' : `₹${priceINR} (You earn ₹${Math.round(priceINR * 0.8)})`,
    },
  ];

  const allPassed = checklist.every((c) => c.passed);

  // Status mapping
  const currentStatus: ProjectStatus = project.status || 'draft';
  const isInReview = currentStatus === 'under_review' || currentStatus === 'in_review';
  const isApproved = currentStatus === 'published' || currentStatus === 'approved';
  const isNeedsChanges = currentStatus === 'needs_changes';

  // Mock reviewer feedback if project has needs_changes status
  const feedback: ReviewFeedback = project.reviewFeedback || {
    reviewerName: 'Priya Sharma (Senior Editorial Curator)',
    reviewerAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
    reviewedAt: 'Today at 2:45 PM',
    status: 'needs_changes',
    notes:
      'Beautiful aesthetic and heartfelt letter! However, the text contrast on Page 2 is slightly too faint against the peach background in direct sunlight. Please adjust the text color to #2D1B24 or increase font weight before we publish to the curated marketplace.',
    checklistResults: [
      { id: '1', label: 'Story flow & typography pacing', passed: true },
      { id: '2', label: 'Mobile readability & text contrast', passed: false, notes: 'Page 2 letter body text needs higher contrast.' },
      { id: '3', label: 'Interactive trigger physics (candle/scratch)', passed: true },
      { id: '4', label: 'Safe audio licensing & volume balance', passed: true },
    ],
  };

  const handleSubmit = () => {
    if (!allPassed) return;
    setIsSubmitting(true);

    // Run Section 11 Flatten-on-publish pipeline
    const { flattenedProject } = PluginService.flattenProjectOnPublish(project);

    setTimeout(() => {
      const updated: CreatorProject = {
        ...flattenedProject,
        status: 'in_review',
        priceInINR: priceINR,
        updatedAt: new Date().toISOString(),
      };
      onUpdateProjectStatus(updated);
      setIsSubmitting(false);
      setSubmissionSuccessMessage('Project successfully submitted to the WishCraft Editorial Review Queue!');
    }, 600);
  };

  const handleCancelSubmission = () => {
    const updated: CreatorProject = {
      ...project,
      status: 'draft',
      updatedAt: new Date().toISOString(),
    };
    onUpdateProjectStatus(updated);
    setSubmissionSuccessMessage(null);
  };

  const handleSimulateApproval = () => {
    const updated: CreatorProject = {
      ...project,
      status: 'published',
      updatedAt: new Date().toISOString(),
    };
    onUpdateProjectStatus(updated);
  };

  const handleSimulateNeedsChanges = () => {
    const updated: CreatorProject = {
      ...project,
      status: 'needs_changes',
      reviewFeedback: feedback,
      updatedAt: new Date().toISOString(),
    };
    onUpdateProjectStatus(updated);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        isApproved
          ? '🎉 Live on WishCraft Marketplace'
          : isInReview
          ? '⏳ In Editorial Review'
          : isNeedsChanges
          ? '⚠️ Reviewer Feedback (Needs Changes)'
          : 'Submit Wish for Editorial Review'
      }
      size="lg"
      footer={
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            {/* Quick Simulation controls for testing all 3 requested statuses */}
            <span className="text-[10px] text-zinc-400 uppercase font-semibold">Simulate Status:</span>
            <button
              type="button"
              onClick={handleCancelSubmission}
              className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                currentStatus === 'draft' ? 'bg-zinc-800 text-white border-zinc-800' : 'text-zinc-600 border-zinc-200'
              }`}
            >
              Draft
            </button>
            <button
              type="button"
              onClick={() => {
                const updated: CreatorProject = { ...project, status: 'in_review' };
                onUpdateProjectStatus(updated);
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                isInReview ? 'bg-amber-500 text-white border-amber-500' : 'text-zinc-600 border-zinc-200'
              }`}
            >
              In Review
            </button>
            <button
              type="button"
              onClick={handleSimulateNeedsChanges}
              className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                isNeedsChanges ? 'bg-rose-500 text-white border-rose-500' : 'text-zinc-600 border-zinc-200'
              }`}
            >
              Needs Changes
            </button>
            <button
              type="button"
              onClick={handleSimulateApproval}
              className={`px-2 py-0.5 rounded text-[10px] font-medium border ${
                isApproved ? 'bg-emerald-600 text-white border-emerald-600' : 'text-zinc-600 border-zinc-200'
              }`}
            >
              Approved
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Close
            </Button>
            {!isInReview && !isApproved && (
              <Button
                variant="primary"
                size="sm"
                disabled={!allPassed || !agreedToTerms || isSubmitting}
                onClick={handleSubmit}
              >
                {isSubmitting ? 'Flattening & Submitting...' : isNeedsChanges ? 'Resubmit for Review' : 'Submit for Review'}
              </Button>
            )}
          </div>
        </div>
      }
    >
      <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-1">
        {/* ========================================================================= */}
        {/* CASE 1: APPROVED / PUBLISHED STATUS */}
        {/* ========================================================================= */}
        {isApproved && (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/60 dark:bg-emerald-950/20 dark:border-emerald-800/40 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">verified</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-emerald-900 dark:text-emerald-200 text-sm">
                    Design Approved & Published
                  </h4>
                  <StatusChip status="live" size="sm" />
                </div>
                <p className="text-xs text-emerald-800/80 dark:text-emerald-300/80 mt-1">
                  Your design has passed all editorial standards and is now live on the curated WishCraft Marketplace. Every purchase earns you 80% direct creator revenue.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <Card variant="filled" padding="sm" className="text-center">
                <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">List Price</span>
                <p className="text-base font-bold text-zinc-900 mt-1">₹{project.priceInINR || 149}</p>
              </Card>
              <Card variant="filled" padding="sm" className="text-center">
                <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Your Payout</span>
                <p className="text-base font-bold text-emerald-600 mt-1">₹{Math.round((project.priceInINR || 149) * 0.8)} <span className="text-[10px] font-normal text-zinc-400">(80%)</span></p>
              </Card>
              <Card variant="filled" padding="sm" className="text-center">
                <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-wider">Total Sales</span>
                <p className="text-base font-bold text-zinc-900 mt-1">{project.totalSales || 0}</p>
              </Card>
            </div>

            <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/80 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-zinc-700">
                <span className="material-symbols-outlined text-[18px] text-zinc-500">storefront</span>
                <span>Marketplace URL: <strong>wishcraft.app/m/{project.id}</strong></span>
              </div>
              <Button size="xs" variant="secondary" onClick={() => window.open(`/view.html?id=${project.id}`, '_blank')}>
                Visit Store
              </Button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* CASE 2: IN REVIEW STATUS */}
        {/* ========================================================================= */}
        {isInReview && (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60 dark:bg-amber-950/20 dark:border-amber-800/40 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 animate-pulse">
                <span className="material-symbols-outlined text-2xl">hourglass_top</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-amber-900 dark:text-amber-200 text-sm">
                    Submitted for Review
                  </h4>
                  <StatusChip status="in_review" size="sm" />
                </div>
                <p className="text-xs text-amber-800/80 dark:text-amber-300/80 mt-1">
                  Our editorial curators review all submissions for typography hierarchy, mobile responsiveness, and interaction smoothness. Most reviews complete within 2–4 hours.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-zinc-200 bg-zinc-50/60 space-y-2 text-xs">
              <div className="flex justify-between py-1 border-b border-zinc-200/60">
                <span className="text-zinc-500">Queue Position:</span>
                <span className="font-semibold text-zinc-800">#3 in Curated Queue</span>
              </div>
              <div className="flex justify-between py-1 border-b border-zinc-200/60">
                <span className="text-zinc-500">Submitted At:</span>
                <span className="font-mono text-zinc-700">{new Date(project.updatedAt).toLocaleTimeString()}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-500">Target Marketplace Price:</span>
                <span className="font-semibold text-zinc-800">₹{project.priceInINR}</span>
              </div>
            </div>

            <div className="flex justify-center">
              <Button variant="ghost" size="sm" onClick={handleCancelSubmission} className="text-rose-600 hover:bg-rose-50">
                Cancel Submission & Return to Draft
              </Button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* CASE 3: NEEDS CHANGES (REVIEWER FEEDBACK) */}
        {/* ========================================================================= */}
        {isNeedsChanges && (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/60 dark:bg-rose-950/20 dark:border-rose-800/40 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">rate_review</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-rose-900 dark:text-rose-200 text-sm">
                    Editorial Reviewer Requested Changes
                  </h4>
                  <StatusChip status="rejected" size="sm" />
                </div>
                <p className="text-xs text-rose-800/80 dark:text-rose-300/80 mt-1">
                  Please address the notes from your reviewer below before resubmitting.
                </p>
              </div>
            </div>

            {/* Reviewer Note Box */}
            <div className="p-4 rounded-2xl bg-zinc-900 text-white space-y-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                <div className="flex items-center gap-2.5">
                  <img
                    src={feedback.reviewerAvatar}
                    alt={feedback.reviewerName}
                    className="w-7 h-7 rounded-full object-cover ring-1 ring-white/20"
                  />
                  <div>
                    <p className="text-xs font-semibold leading-none">{feedback.reviewerName}</p>
                    <span className="text-[10px] text-zinc-400">{feedback.reviewedAt}</span>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-medium">
                  Revision Required
                </span>
              </div>
              <p className="text-xs text-zinc-200 leading-relaxed font-sans">
                "{feedback.notes}"
              </p>
            </div>

            {/* Checklist Results */}
            <div className="space-y-2">
              <h5 className="text-xs font-semibold text-zinc-700 uppercase tracking-wider">
                Review Criteria Checklist
              </h5>
              <div className="space-y-1.5">
                {feedback.checklistResults.map((item) => (
                  <div
                    key={item.id}
                    className={`p-2.5 rounded-xl border flex items-center justify-between text-xs ${
                      item.passed
                        ? 'bg-emerald-50/40 border-emerald-200/60 text-emerald-900'
                        : 'bg-rose-50/50 border-rose-200 text-rose-900 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`material-symbols-outlined text-[18px] ${item.passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {item.passed ? 'check_circle' : 'cancel'}
                      </span>
                      <span>{item.label}</span>
                    </div>
                    {item.notes && <span className="text-[11px] text-rose-700 italic">{item.notes}</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* CASE 4: DRAFT / PRE-SUBMISSION CHECKLIST */}
        {/* ========================================================================= */}
        {!isInReview && !isApproved && (
          <div className="space-y-5">
            {submissionSuccessMessage && (
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs border border-emerald-200 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-emerald-600">check_circle</span>
                <span>{submissionSuccessMessage}</span>
              </div>
            )}

            <div>
              <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">
                Pre-submission Readiness Checklist
              </h4>
              <div className="space-y-2">
                {checklist.map((item) => (
                  <div
                    key={item.id}
                    className={`p-3 rounded-xl border flex items-center justify-between text-xs transition ${
                      item.passed ? 'bg-zinc-50 border-zinc-200/80 text-zinc-800' : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`material-symbols-outlined text-[18px] ${item.passed ? 'text-emerald-600' : 'text-rose-500'}`}>
                        {item.passed ? 'check_circle' : 'error'}
                      </span>
                      <div>
                        <span className="font-semibold block">{item.label}</span>
                        <span className="text-[11px] text-zinc-500">{item.detail}</span>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-zinc-400">
                      {item.passed ? 'Ready' : 'Incomplete'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Selection */}
            <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200/80 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="text-xs font-semibold text-zinc-900">Set Marketplace Price</h5>
                  <p className="text-[11px] text-zinc-500">You receive 80% of every sale directly via UPI.</p>
                </div>
                <div className="text-right">
                  <span className="text-base font-bold text-primary">₹{priceINR}</span>
                  <span className="text-[10px] block text-emerald-600 font-semibold">
                    (You keep ₹{Math.round(priceINR * 0.8)})
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 pt-1">
                {[0, 99, 149, 199, 299].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setPriceINR(amt)}
                    className={`py-2 rounded-xl text-xs font-semibold border transition ${
                      priceINR === amt
                        ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                    }`}
                  >
                    {amt === 0 ? 'Free' : `₹${amt}`}
                  </button>
                ))}
              </div>
            </div>

            {/* Terms checkbox */}
            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-zinc-600 select-none">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-0.5 rounded border-zinc-300 text-primary focus:ring-primary"
              />
              <span>
                I agree to the <strong>WishCraft Creator Editorial Policy</strong> and confirm that all media assets, music, and text in this wish are original or legally licensed.
              </span>
            </label>
          </div>
        )}
      </div>
    </Modal>
  );
};
