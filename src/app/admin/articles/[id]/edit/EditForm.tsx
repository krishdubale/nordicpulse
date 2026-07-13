"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { updateArticle } from "./actions";

const TipTapEditor = dynamic(() => import("@/components/admin/TipTapEditor"), {
  ssr: false,
  loading: () => <div className="border border-gray-300 rounded min-h-[400px] flex items-center justify-center text-np-muted">Loading editor...</div>,
});

interface ArticleData {
  id: string;
  headline: string;
  slug: string;
  intro: string;
  body: string;
  featuredImage: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  status: string;
  categoryId: string;
  scheduledAt: string;
}

interface EditFormProps {
  article: ArticleData;
  categories: { id: string; name: string }[];
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[æ]/g, "ae")
    .replace(/[ø]/g, "o")
    .replace(/[å]/g, "a")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export default function EditForm({ article, categories }: EditFormProps) {
  const [body, setBody] = useState(article.body);
  const [headline, setHeadline] = useState(article.headline);
  const [intro, setIntro] = useState(article.intro);
  const [categoryId, setCategoryId] = useState(article.categoryId);
  const [featuredImage, setFeaturedImage] = useState(article.featuredImage ?? "");
  const [metaTitle, setMetaTitle] = useState(article.metaTitle ?? "");
  const [metaDescription, setMetaDescription] = useState(article.metaDescription ?? "");
  const [slug, setSlug] = useState(article.slug);
  const [status, setStatus] = useState(article.status);
  const [scheduledAt, setScheduledAt] = useState(article.scheduledAt);
  const [seoOpen, setSeoOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleHeadlineChange = useCallback((value: string) => {
    setHeadline(value);
    setSlug(slugify(value));
  }, []);

  const handleImageUpload = useCallback(async (file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json() as { url: string };
      setFeaturedImage(data.url);
    } catch {
      alert("Image upload failed");
    } finally {
      setUploading(false);
    }
  }, []);

  const handleSubmit = useCallback(async (publishStatus: string) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.set("id", article.id);
      formData.set("headline", headline);
      formData.set("intro", intro);
      formData.set("body", body);
      formData.set("categoryId", categoryId);
      formData.set("slug", slug || slugify(headline));
      formData.set("featuredImage", featuredImage);
      formData.set("metaTitle", metaTitle);
      formData.set("metaDescription", metaDescription);
      formData.set("status", publishStatus);
      if (publishStatus === "scheduled" && scheduledAt) {
        formData.set("scheduledAt", scheduledAt);
      }
      await updateArticle(formData);
    } catch {
      alert("Failed to save article");
      setSubmitting(false);
    }
  }, [article.id, headline, intro, body, categoryId, slug, featuredImage, metaTitle, metaDescription, scheduledAt]);

  return (
    <div className="flex gap-8">
      {/* Left Column — 70% */}
      <div className="flex-[7] space-y-6">
        {/* Headline */}
        <div>
          <label className="block text-sm font-semibold text-np-muted uppercase mb-2">Headline</label>
          <input
            type="text"
            value={headline}
            onChange={(e) => handleHeadlineChange(e.target.value)}
            className="w-full border border-gray-300 rounded px-4 py-3 text-lg font-headline focus:border-np-secondary outline-none transition-colors"
            placeholder="Enter article headline..."
          />
        </div>

        {/* Intro */}
        <div>
          <label className="block text-sm font-semibold text-np-muted uppercase mb-2">Introduction</label>
          <textarea
            value={intro}
            onChange={(e) => setIntro(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded px-4 py-3 focus:border-np-secondary outline-none transition-colors resize-y"
            placeholder="Brief intro paragraph..."
          />
        </div>

        {/* Body Editor */}
        <div>
          <label className="block text-sm font-semibold text-np-muted uppercase mb-2">Body</label>
          <TipTapEditor content={body} onChange={setBody} />
        </div>
      </div>

      {/* Right Column — 30% */}
      <div className="flex-[3] space-y-6">
        {/* Category */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <label className="block text-sm font-semibold text-np-muted uppercase mb-2">Category</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 bg-white focus:border-np-secondary outline-none transition-colors"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Featured Image */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <label className="block text-sm font-semibold text-np-muted uppercase mb-2">Featured Image</label>
          {featuredImage && (
            <div className="mb-3 relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={featuredImage} alt="Featured preview" className="w-full h-auto rounded border border-gray-200" />
              <button
                type="button"
                onClick={() => setFeaturedImage("")}
                className="absolute top-2 right-2 bg-red-600 text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Remove
              </button>
            </div>
          )}
          
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Paste image URL (e.g., Unsplash)..."
              value={featuredImage}
              onChange={(e) => setFeaturedImage(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-np-secondary outline-none transition-colors"
            />
            
            <div className="flex items-center gap-4">
              <span className="text-xs text-np-muted font-bold uppercase">OR UPLOAD:</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleImageUpload(file);
                }}
                className="flex-1 text-sm text-np-muted file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-np-primary file:text-white hover:file:bg-np-accent file:cursor-pointer file:transition-colors"
              />
            </div>
          </div>
          
          {uploading && <p className="text-xs text-np-muted mt-2">Uploading...</p>}
        </div>

        {/* SEO Section (Collapsible) */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <button
            type="button"
            onClick={() => setSeoOpen(!seoOpen)}
            className="w-full flex justify-between items-center p-4 text-sm font-semibold text-np-muted uppercase hover:bg-gray-50 transition-colors"
          >
            SEO Settings
            <span className="text-lg">{seoOpen ? "−" : "+"}</span>
          </button>
          {seoOpen && (
            <div className="p-4 pt-0 space-y-3 border-t border-gray-200">
              <div>
                <label className="block text-xs font-semibold text-np-muted mb-1">Meta Title</label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-np-secondary outline-none transition-colors"
                  placeholder="SEO title..."
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-np-muted mb-1">Meta Description</label>
                <textarea
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  rows={2}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-np-secondary outline-none transition-colors resize-y"
                  placeholder="SEO description..."
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-np-muted mb-1">Slug</label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm font-mono focus:border-np-secondary outline-none transition-colors"
                  placeholder="article-url-slug"
                />
              </div>
            </div>
          )}
        </div>

        {/* Status */}
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <label className="block text-sm font-semibold text-np-muted uppercase mb-3">Status</label>
          <div className="space-y-2">
            {(["draft", "published", "scheduled"] as const).map((s) => (
              <label key={s} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value={s}
                  checked={status === s}
                  onChange={() => setStatus(s)}
                  className="accent-np-secondary"
                />
                <span className="text-sm capitalize font-semibold text-np-text">{s}</span>
              </label>
            ))}
          </div>
          {status === "scheduled" && (
            <div className="mt-3">
              <label className="block text-xs font-semibold text-np-muted mb-1">Schedule Date</label>
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-np-secondary outline-none transition-colors"
              />
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => handleSubmit("draft")}
            disabled={submitting}
            className="w-full bg-np-primary text-white py-3 rounded font-semibold text-sm hover:bg-np-accent transition-colors disabled:opacity-50"
          >
            {submitting ? "Saving..." : "Save Draft"}
          </button>
          <button
            type="button"
            onClick={() => handleSubmit(status === "scheduled" ? "scheduled" : "published")}
            disabled={submitting}
            className="w-full bg-np-secondary text-white py-3 rounded font-semibold text-sm hover:bg-red-700 transition-colors disabled:opacity-50"
          >
            {submitting ? "Updating..." : status === "scheduled" ? "Schedule" : "Publish"}
          </button>
        </div>
      </div>
    </div>
  );
}
