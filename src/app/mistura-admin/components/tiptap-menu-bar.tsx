import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Columns3Cog,
  Grid2X2X,
  Heading1,
  Heading2,
  Heading3,
  Highlighter,
  Italic,
  List,
  ListOrdered,
  ListX,
  Strikethrough,
  Table,
  TableColumnsSplit,
  TableRowsSplit,
  Link as LinkIcon,
  Image as ImageIcon,
  Link2Off,
} from "lucide-react";

import { Editor } from "@tiptap/react";
import { Toggle } from "@/components/ui/toggle";

export default function TiptapMenuBar({ editor }: { editor: Editor | null }) {
  if (!editor) {
    return null;
  }

  const Options = [
    {
      icon: <Heading1 className="size-4" />,
      onClick: () => editor.chain().focus().toggleHeading({ level: 1 }).run(),
      preesed: editor.isActive("heading", { level: 1 }),
    },
    {
      icon: <Heading2 className="size-4" />,
      onClick: () => editor.chain().focus().toggleHeading({ level: 2 }).run(),
      preesed: editor.isActive("heading", { level: 2 }),
    },
    {
      icon: <Heading3 className="size-4" />,
      onClick: () => editor.chain().focus().toggleHeading({ level: 3 }).run(),
      preesed: editor.isActive("heading", { level: 3 }),
    },
    {
      icon: <Bold className="size-4" />,
      onClick: () => editor.chain().focus().toggleBold().run(),
      preesed: editor.isActive("bold"),
    },
    {
      icon: <Italic className="size-4" />,
      onClick: () => editor.chain().focus().toggleItalic().run(),
      preesed: editor.isActive("italic"),
    },
    {
      icon: <Strikethrough className="size-4" />,
      onClick: () => editor.chain().focus().toggleStrike().run(),
      preesed: editor.isActive("strike"),
    },
    {
      icon: <AlignLeft className="size-4" />,
      onClick: () => editor.chain().focus().setTextAlign("left").run(),
      preesed: editor.isActive({ textAlign: "left" }),
    },
    {
      icon: <AlignCenter className="size-4" />,
      onClick: () => editor.chain().focus().setTextAlign("center").run(),
      preesed: editor.isActive({ textAlign: "center" }),
    },
    {
      icon: <AlignRight className="size-4" />,
      onClick: () => editor.chain().focus().setTextAlign("right").run(),
      preesed: editor.isActive({ textAlign: "right" }),
    },
    {
      icon: <List className="size-4" />,
      onClick: () => editor.chain().focus().toggleBulletList().run(),
      preesed: editor.isActive("bulletList"),
    },
    {
      icon: <ListOrdered className="size-4" />,
      onClick: () => editor.chain().focus().toggleOrderedList().run(),
      preesed: editor.isActive("orderedList"),
    },
    {
      icon: <Highlighter className="size-4" />,
      onClick: () => editor.chain().focus().toggleHighlight().run(),
      preesed: editor.isActive("highlight"),
    },
    {
      icon: <LinkIcon className="size-4" />,
      onClick: () => {
        const url = window.prompt('Enter URL');
        if (!url) return;
        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
      },
      preesed: editor.isActive('link'),
    },
    {
      icon: <Link2Off className="size-4" />,
      onClick: () => editor.chain().focus().unsetLink().run(),
      preesed: !editor.isActive('link'),
    },
    {
      icon: <ImageIcon className="size-4" />,
      onClick: () => {
        const url = window.prompt('Enter image URL');
        if (!url) return;
        editor.chain().focus().setImage({ src: url }).run();
      },
      preesed: false,
    },
    {
      icon: <Table className="size-4" />,
      onClick: () => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(),
      preesed: editor.isActive("table"),
    },
    {
      icon: <TableColumnsSplit className="size-4" />,
      onClick: () => editor.chain().focus().addColumnBefore().run(),
      preesed: editor.isActive("table"),
    },
    {
      icon: <Columns3Cog className="size-4" />,
      onClick: () => editor.chain().focus().deleteColumn().run(),
      preesed: editor.isActive("table"),
    },
    {
      icon: <TableRowsSplit className="size-4" />,
      onClick: () => editor.chain().focus().addRowBefore().run(),
      preesed: editor.isActive("table"),
    },
    {
      icon: <ListX className="size-4" />,
      onClick: () => editor.chain().focus().deleteRow().run(),
      preesed: editor.isActive("table"),
    },
    {
      icon: <Grid2X2X className="size-4" color="red" />,
      onClick: () => editor.chain().focus().deleteTable().run(),
      preesed: editor.isActive("table"),
    },
    
  ];

  return (
    <div className="border-b-2 p-1 mb-1 bg-slate-50 space-x-2 z-50">
      {Options.map((option, index) => (
        <Toggle
          key={index}
          pressed={option.preesed}
          onPressedChange={option.onClick}
        >
          {option.icon}
        </Toggle>
      ))}
    </div>
  );
}