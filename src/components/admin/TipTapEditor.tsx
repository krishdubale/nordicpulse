"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Youtube from "@tiptap/extension-youtube";
import Placeholder from "@tiptap/extension-placeholder";
import { Node, mergeAttributes } from "@tiptap/core";
import { useState, useEffect } from "react";

// --- CUSTOM FIGURE EXTENSION ---
const Figure = Node.create({
  name: "figure",
  group: "block",
  atom: true, // Treated as a single block in the editor
  draggable: true,

  addAttributes() {
    return {
      src: { default: null },
      alignment: { default: "center" }, // 'left', 'center', 'right'
      size: { default: "full" }, // 'small', 'medium', 'large', 'full'
      caption: { default: "" },
    };
  },

  parseHTML() {
    return [
      {
        tag: "figure",
        getAttrs: (node) => {
          const dom = node as HTMLElement;
          const img = dom.querySelector("img");
          const figcaption = dom.querySelector("figcaption");
          return {
            src: img?.getAttribute("src"),
            alignment: dom.getAttribute("data-align") || "center",
            size: dom.getAttribute("data-size") || "full",
            caption: figcaption?.innerText || "",
          };
        },
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const { src, alignment, size, caption, ...rest } = HTMLAttributes;

    let alignClass = "mx-auto";
    if (alignment === "left") alignClass = "float-left mr-6 mb-4";
    if (alignment === "right") alignClass = "float-right ml-6 mb-4";

    let sizeClass = "w-full max-w-full";
    if (size === "small") sizeClass = "w-[300px] max-w-full";
    if (size === "medium") sizeClass = "w-[600px] max-w-full";
    if (size === "large") sizeClass = "w-[900px] max-w-full";

    const content: (string | Record<string, string> | unknown[])[] = [
      "img",
      { src, class: "w-full h-auto rounded border border-gray-200" },
    ];

    if (caption) {
      content.push(["figcaption", { class: "text-sm text-gray-500 text-center mt-2 italic" }, caption]);
    }

    return [
      "figure",
      mergeAttributes(rest, {
        class: `${alignClass} ${sizeClass} clear-both my-6 block`,
        "data-align": alignment,
        "data-size": size,
      }),
      ...content,
    ];
  },

});
// -------------------------------

interface TipTapEditorProps {
  content: string;
  onChange: (html: string) => void;
}

interface ToolbarButtonProps {
  onClick: () => void;
  active?: boolean;
  children: React.ReactNode;
}

function ToolbarButton({ onClick, active, children }: ToolbarButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-9 h-9 flex items-center justify-center border border-gray-300 text-sm font-bold rounded
        ${active ? "bg-np-primary text-white border-np-primary" : "bg-white text-np-text hover:bg-gray-100"}
        transition-colors`}
    >
      {children}
    </button>
  );
}

export default function TipTapEditor({ content, onChange }: TipTapEditorProps) {
  // Modals state
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkText, setLinkText] = useState("");
  const [linkNewTab, setLinkNewTab] = useState(false);

  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  
  // Editor setup
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4] } }),
      Underline,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: "text-np-secondary underline" },
      }),
      Figure,
      Youtube.configure({ HTMLAttributes: { class: "w-full aspect-video" } }),
      Placeholder.configure({ placeholder: "Start writing your article..." }),
    ],
    content,
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
    editorProps: {
      attributes: {
        class: "tiptap-editor min-h-[400px] p-4 outline-none",
      },
    },
  });

  // Keep link modal state synced if editing existing link
  useEffect(() => {
    if (linkModalOpen && editor) {
      const prevUrl = editor.getAttributes("link").href;
      const prevTarget = editor.getAttributes("link").target;
      setLinkUrl(prevUrl || "");
      setLinkNewTab(prevTarget === "_blank");
      
      const { from, to } = editor.state.selection;
      if (from !== to) {
        setLinkText(editor.state.doc.textBetween(from, to, " "));
      } else {
        setLinkText("");
      }
    }
  }, [linkModalOpen, editor]);

  if (!editor) return null;

  const insertLink = () => {
    if (linkUrl) {
      if (linkText && editor.state.selection.empty) {
        editor.chain().focus().insertContent(`<a href="${linkUrl}" ${linkNewTab ? 'target="_blank"' : ''}>${linkText}</a>`).run();
      } else {
        editor.chain().focus().extendMarkRange("link").setLink({
          href: linkUrl,
          target: linkNewTab ? "_blank" : null,
        }).run();
      }
    } else {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
    }
    setLinkModalOpen(false);
    setLinkUrl("");
    setLinkText("");
  };

  const insertImage = () => {
    if (imageUrl) {
      editor.chain().focus().insertContent({ type: "figure", attrs: { src: imageUrl } }).run();
    }
    setImageModalOpen(false);
    setImageUrl("");
  };

  const isFigureActive = editor.isActive("figure");
  const figureAttrs = editor.getAttributes("figure");

  return (
    <div className="border border-gray-300 rounded overflow-hidden bg-white relative">
      
      {/* TOOLBAR */}
      <div className="flex flex-col border-b border-gray-300">
        <div className="flex flex-wrap gap-1 p-2 bg-gray-50">
          <ToolbarButton onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")}>B</ToolbarButton>
          <ToolbarButton onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")}>I</ToolbarButton>
          <ToolbarButton onClick={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive("underline")}>U</ToolbarButton>
          <div className="w-px bg-gray-300 mx-1" />
          <ToolbarButton onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })}>H2</ToolbarButton>
          <ToolbarButton onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive("heading", { level: 3 })}>H3</ToolbarButton>
          <ToolbarButton onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()} active={editor.isActive("heading", { level: 4 })}>H4</ToolbarButton>
          <div className="w-px bg-gray-300 mx-1" />
          <ToolbarButton onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")}>&bull;</ToolbarButton>
          <ToolbarButton onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")}>1.</ToolbarButton>
          <ToolbarButton onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive("blockquote")}>&ldquo;</ToolbarButton>
          <div className="w-px bg-gray-300 mx-1" />
          
          <ToolbarButton onClick={() => setLinkModalOpen(true)} active={editor.isActive("link")}>🔗</ToolbarButton>
          <ToolbarButton onClick={() => setImageModalOpen(true)} active={editor.isActive("figure")}>🖼</ToolbarButton>
          <ToolbarButton onClick={() => {
            const url = window.prompt("Enter YouTube URL:");
            if (url) editor.commands.setYoutubeVideo({ src: url });
          }}>▶</ToolbarButton>
        </div>

        {/* IMAGE SETTINGS SUB-TOOLBAR (Only shows when image is selected) */}
        {isFigureActive && (
          <div className="flex flex-wrap items-center gap-4 p-2 bg-blue-50 border-t border-blue-200">
            <span className="text-xs font-bold text-blue-800 uppercase">Image Settings:</span>
            
            <div className="flex gap-1 border border-blue-300 rounded bg-white overflow-hidden">
              <button type="button" onClick={() => editor.chain().focus().updateAttributes("figure", { alignment: "left" }).run()} className={`px-2 py-1 text-xs font-semibold ${figureAttrs.alignment === "left" ? "bg-blue-600 text-white" : "hover:bg-blue-100 text-blue-900"}`}>Left</button>
              <button type="button" onClick={() => editor.chain().focus().updateAttributes("figure", { alignment: "center" }).run()} className={`px-2 py-1 text-xs font-semibold ${figureAttrs.alignment === "center" ? "bg-blue-600 text-white" : "hover:bg-blue-100 text-blue-900"}`}>Center</button>
              <button type="button" onClick={() => editor.chain().focus().updateAttributes("figure", { alignment: "right" }).run()} className={`px-2 py-1 text-xs font-semibold ${figureAttrs.alignment === "right" ? "bg-blue-600 text-white" : "hover:bg-blue-100 text-blue-900"}`}>Right</button>
            </div>

            <div className="flex gap-1 border border-blue-300 rounded bg-white overflow-hidden">
              <button type="button" onClick={() => editor.chain().focus().updateAttributes("figure", { size: "small" }).run()} className={`px-2 py-1 text-xs font-semibold ${figureAttrs.size === "small" ? "bg-blue-600 text-white" : "hover:bg-blue-100 text-blue-900"}`}>Small</button>
              <button type="button" onClick={() => editor.chain().focus().updateAttributes("figure", { size: "medium" }).run()} className={`px-2 py-1 text-xs font-semibold ${figureAttrs.size === "medium" ? "bg-blue-600 text-white" : "hover:bg-blue-100 text-blue-900"}`}>Medium</button>
              <button type="button" onClick={() => editor.chain().focus().updateAttributes("figure", { size: "large" }).run()} className={`px-2 py-1 text-xs font-semibold ${figureAttrs.size === "large" ? "bg-blue-600 text-white" : "hover:bg-blue-100 text-blue-900"}`}>Large</button>
              <button type="button" onClick={() => editor.chain().focus().updateAttributes("figure", { size: "full" }).run()} className={`px-2 py-1 text-xs font-semibold ${figureAttrs.size === "full" ? "bg-blue-600 text-white" : "hover:bg-blue-100 text-blue-900"}`}>Full</button>
            </div>

            <input
              type="text"
              placeholder="Caption text..."
              value={figureAttrs.caption || ""}
              onChange={(e) => editor.chain().focus().updateAttributes("figure", { caption: e.target.value }).run()}
              className="flex-1 min-w-[150px] max-w-sm px-2 py-1 text-xs border border-blue-300 rounded outline-none focus:border-blue-600"
            />
          </div>
        )}
      </div>

      {/* MODALS */}
      {linkModalOpen && (
        <div className="absolute top-12 left-2 z-10 bg-white border border-gray-300 shadow-xl rounded-lg p-4 w-80">
          <h4 className="text-sm font-bold uppercase mb-3 text-gray-800">Insert Link</h4>
          <input
            type="url"
            placeholder="URL (https://...)"
            value={linkUrl}
            onChange={(e) => setLinkUrl(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-3 outline-none focus:border-np-secondary"
            autoFocus
          />
          <input
            type="text"
            placeholder="Link text..."
            value={linkText}
            onChange={(e) => setLinkText(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-3 outline-none focus:border-np-secondary"
          />
          <label className="flex items-center gap-2 mb-4 cursor-pointer">
            <input type="checkbox" checked={linkNewTab} onChange={(e) => setLinkNewTab(e.target.checked)} className="accent-np-secondary" />
            <span className="text-sm font-semibold text-gray-700">Open in new tab</span>
          </label>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setLinkModalOpen(false)} className="px-3 py-1.5 text-sm font-bold text-gray-500 hover:text-gray-800">Cancel</button>
            <button type="button" onClick={insertLink} className="px-3 py-1.5 text-sm font-bold bg-np-secondary text-white rounded hover:bg-red-700">Insert</button>
          </div>
        </div>
      )}

      {imageModalOpen && (
        <div className="absolute top-12 left-2 z-10 bg-white border border-gray-300 shadow-xl rounded-lg p-4 w-80">
          <h4 className="text-sm font-bold uppercase mb-3 text-gray-800">Insert Image URL</h4>
          <input
            type="url"
            placeholder="https://..."
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm mb-4 outline-none focus:border-np-secondary"
            autoFocus
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setImageModalOpen(false)} className="px-3 py-1.5 text-sm font-bold text-gray-500 hover:text-gray-800">Cancel</button>
            <button type="button" onClick={insertImage} className="px-3 py-1.5 text-sm font-bold bg-np-secondary text-white rounded hover:bg-red-700">Insert</button>
          </div>
        </div>
      )}

      {/* EDITOR CONTENT */}
      <EditorContent editor={editor} />
    </div>
  );
}
