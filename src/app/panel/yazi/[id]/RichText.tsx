"use client";

import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

/** Yazı metni editörü (Tiptap) — yalnızca panelin kullandığı biçimler açık */
export function RichText({
  initialHtml,
  onChange,
}: {
  initialHtml: string;
  onChange: (html: string) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        code: false,
        codeBlock: false,
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
    ],
    content: initialHtml,
    editorProps: {
      attributes: {
        class:
          "article-body min-h-[420px] px-5 py-6 text-lg leading-[1.85] text-[#2E3542] outline-none md:px-8",
        "aria-label": "Yazı metni",
      },
    },
    onUpdate: ({ editor: e }) => onChange(e.getHTML()),
  });

  return (
    <div className="border border-line bg-white">
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}

function Toolbar({ editor }: { editor: Editor | null }) {
  const e = editor;
  const state = e
    ? {
        h2: e.isActive("heading", { level: 2 }),
        h3: e.isActive("heading", { level: 3 }),
        bold: e.isActive("bold"),
        italic: e.isActive("italic"),
        ul: e.isActive("bulletList"),
        ol: e.isActive("orderedList"),
        quote: e.isActive("blockquote"),
        link: e.isActive("link"),
        canUndo: e.can().undo(),
        canRedo: e.can().redo(),
      }
    : null;
  if (!editor || !state)
    return <div className="h-[49px] border-b border-line bg-sand/40" />;

  const chain = () => editor.chain().focus();

  function setLink() {
    if (!editor) return;
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt(
      "Bağlantı adresi (boş bırakırsanız bağlantı kaldırılır)",
      prev ?? "https://",
    );
    if (url === null) return;
    if (!url.trim() || url.trim() === "https://") {
      chain().extendMarkRange("link").unsetLink().run();
      return;
    }
    chain().extendMarkRange("link").setLink({ href: url.trim() }).run();
  }

  const buttons: {
    label: string;
    title: string;
    active?: boolean;
    disabled?: boolean;
    run: () => void;
    className?: string;
  }[] = [
    {
      label: "Ara başlık",
      title: "Ara başlık",
      active: state.h2,
      run: () => chain().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "Alt başlık",
      title: "Küçük alt başlık",
      active: state.h3,
      run: () => chain().toggleHeading({ level: 3 }).run(),
    },
    {
      label: "K",
      title: "Kalın (Ctrl+B)",
      active: state.bold,
      run: () => chain().toggleBold().run(),
      className: "font-bold",
    },
    {
      label: "İ",
      title: "İtalik (Ctrl+I)",
      active: state.italic,
      run: () => chain().toggleItalic().run(),
      className: "italic font-serif",
    },
    {
      label: "• Liste",
      title: "Madde işaretli liste",
      active: state.ul,
      run: () => chain().toggleBulletList().run(),
    },
    {
      label: "1. Liste",
      title: "Numaralı liste",
      active: state.ol,
      run: () => chain().toggleOrderedList().run(),
    },
    {
      label: "Alıntı",
      title: "Alıntı",
      active: state.quote,
      run: () => chain().toggleBlockquote().run(),
    },
    {
      label: "Bağlantı",
      title: "Bağlantı ekle",
      active: state.link,
      run: setLink,
    },
    {
      label: "↶",
      title: "Geri al (Ctrl+Z)",
      disabled: !state.canUndo,
      run: () => chain().undo().run(),
    },
    {
      label: "↷",
      title: "Yinele (Ctrl+Y)",
      disabled: !state.canRedo,
      run: () => chain().redo().run(),
    },
  ];

  return (
    <div
      className="sticky top-0 z-10 flex flex-wrap gap-1 border-b border-line bg-white/95 p-2 backdrop-blur"
      role="toolbar"
      aria-label="Biçimlendirme"
    >
      {buttons.map((b) => (
        <button
          key={b.title}
          type="button"
          title={b.title}
          aria-pressed={b.active}
          disabled={b.disabled}
          onMouseDown={(e) => e.preventDefault()}
          onClick={b.run}
          className={`min-w-9 px-2.5 py-1.5 text-[13px] transition-colors disabled:opacity-30 ${
            b.active ? "bg-navy text-white" : "text-navy hover:bg-sand"
          } ${b.className ?? ""}`}
        >
          {b.label}
        </button>
      ))}
    </div>
  );
}
