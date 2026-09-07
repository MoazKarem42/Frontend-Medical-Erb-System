import { Controller, useFormContext } from 'react-hook-form';
import { Box, Typography, IconButton, Stack } from '@mui/material';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';

export default function RHFTiptapEditor({ name, label }) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      defaultValue=""
      render={({ field }) => {
        const editor = useEditor({
          extensions: [StarterKit],
          content: field.value,

          onUpdate({ editor }) {
            field.onChange(editor.getHTML());
          },
        });

        if (!editor) return null;

        return (
          <Box>
            {/* Label */}
            {label && (
              <Typography variant="body2" sx={{ mb: 1 }}>
                {label}
              </Typography>
            )}

            <Stack
              direction="row"
              spacing={1}
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '8px 8px 0 0',
                px: 1,
                py: 0.5,
                bgcolor: 'background.default',
              }}
            >
              <IconButton
                size="small"
                onClick={() => editor.chain().focus().toggleBold().run()}
                color={editor.isActive('bold') ? 'primary' : 'default'}
              >
                <FormatBoldIcon fontSize="small" />
              </IconButton>

              <IconButton
                size="small"
                onClick={() => editor.chain().focus().toggleItalic().run()}
                color={editor.isActive('italic') ? 'primary' : 'default'}
              >
                <FormatItalicIcon fontSize="small" />
              </IconButton>

              <IconButton
                size="small"
                onClick={() => editor.chain().focus().toggleBulletList().run()}
                color={editor.isActive('bulletList') ? 'primary' : 'default'}
              >
                <FormatListBulletedIcon fontSize="small" />
              </IconButton>
            </Stack>

            <Box
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderTop: 'none',
                borderRadius: '0 0 8px 8px',
                p: 2,
                minHeight: 150,
                bgcolor: 'background.paper',

                '& .ProseMirror': {
                  outline: 'none',
                  minHeight: 120,
                },
              }}
            >
              <EditorContent editor={editor} />
            </Box>
          </Box>
        );
      }}
    />
  );
}
