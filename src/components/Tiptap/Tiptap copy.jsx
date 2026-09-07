/* eslint-disable react/prop-types */

import './styles.css';
import './styles.module.css';
import { Placeholder } from '@tiptap/extension-placeholder';
import { Color } from '@tiptap/extension-color';
import ListItem from '@tiptap/extension-list-item';
import TextStyle from '@tiptap/extension-text-style';
import { Underline } from '@tiptap/extension-underline';
import Highlight from '@tiptap/extension-highlight';
import BulletList from '@tiptap/extension-bullet-list';
import FontFamily from '@tiptap/extension-font-family';
// import FileHandler from '@tiptap-pro/extension-file-handler';
import { Subscript } from '@tiptap/extension-subscript';
import { Superscript } from '@tiptap/extension-superscript';
import { TextAlign } from '@tiptap/extension-text-align';
import { Blockquote } from '@tiptap/extension-blockquote';
import { Image } from '@tiptap/extension-image';
import Document from '@tiptap/extension-document';
import Paragraph from '@tiptap/extension-paragraph';
import Bold from '@tiptap/extension-bold';
import Heading from '@tiptap/extension-heading';
import Text from '@tiptap/extension-text';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableHeader from '@tiptap/extension-table-header';
import TableCell from '@tiptap/extension-table-cell';
import { Link } from '@tiptap/extension-link';
import { generateHTML } from '@tiptap/html';
import { Youtube } from '@tiptap/extension-youtube';
import { useEditor, EditorContent } from '@tiptap/react';
import React, { useEffect, useMemo, useState } from 'react';
import { Box } from '@mui/system';
import CodeBlock from '@tiptap/extension-code-block'

import TabExtension from './extensions/indent';
import Audio from './extensions/audio';
import Video from './extensions/video';
import Iframe from './extensions/iframe';
import File from './extensions/file';
import FileUpload from './extensions/fileUpload';
import StarterKit from '@tiptap/starter-kit';

import MenuBar from './MenuBar';
import InputDialog from './InputDialog';
import { Dialog, DialogContent, DialogTitle, Button, DialogActions, TextField } from '@mui/material';
import SearchReplace from './extensions/searchAndReplace';
import { Embed } from './extensions/embed';

const ExtendedHeading = Heading.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      outlined: {
        default: true,
        renderHTML: () => {
          return { class: 'outlined-block' };
        },
        parseHTML: () => ({
          outlined: true
        })
      }
    };
  }
});

const CustomLink = Link.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      target: {
        default: null,
        parseHTML: (element) => element.getAttribute('target'),
        renderHTML: (attributes) => {
          if (!attributes.target) {
            return {};
          }
          return { target: attributes.target };
        }
      },
      class: {
        default: 'link_url outlined-block',
        parseHTML: (element) => element.getAttribute('class'),
        renderHTML: (attributes) => {
          if (!attributes.class) {
            return {};
          }
          const classes = attributes.class.split(' ').concat(['outlined-block']);
          return { class: classes.join(' ') };
        }
      }
    };
  },
  addCommands() {
    return {
      ...this.parent?.(),
      setLink:
        (attributes) =>
          ({ commands }) => {
            return commands.setMark(this.name, attributes);
          },
      toggleLink:
        (attributes) =>
          ({ commands }) => {
            return commands.toggleMark(this.name, attributes);
          },
      unsetLink:
        () =>
          ({ commands }) => {
            return commands.unsetMark(this.name);
          }
    };
  }
});

const ExtendedImage = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      outlined: {
        default: true,
        renderHTML: (attributes) => {
          return {
            class: 'outlined-block'
          };
        },
        parseHTML: () => ({
          outlined: true
        })
      },
      textAlign: {
        default: 'left',
        renderHTML: (attributes) => {
          return { class: `align-${attributes.textAlign}` };
        },
        // parseHTML: (element) => ({
        //   textAlign: element.className.includes('align-') ? element.className.split('align-')[1] : 'left'
        // })
        // parseHTML: (element) => ({
        //   ...this.parent?.().parseHTML?.(element),
        //   src: element.getAttribute('src'),
        //   alt: element.getAttribute('alt') ?? '',
        // })
      }
    };
  }
});

const ExtendedYoutube = Youtube.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      textAlign: {
        default: 'left',
        renderHTML: (attributes) => {
          const classes = [`align-${attributes.textAlign}`, 'outlined-block'];
          return { class: classes.join(' ') };
        },
        parseHTML: (element) => ({
          textAlign: element.className.includes('align-') ? element.className.split('align-')[1] : 'left'
        })
      },
      outlined: {
        default: true,
        renderHTML: () => {
          return { class: 'outlined-block' };
        },
        parseHTML: () => ({
          outlined: true
        })
      }
    };
  }
});

const ExtendedParagraph = Paragraph.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      outlined: {
        default: true,
        renderHTML: (attributes) => {
          return {
            class: 'outlined-block'
          };
        },
        parseHTML: () => ({
          outlined: true
        })
      }
    };
  }
});

const ExtendedDocument = Document.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      outlined: {
        default: true,
        renderHTML: (attributes) => {
          return {
            class: 'outlined-block'
          };
        },
        parseHTML: () => ({
          outlined: true
        })
      }
    };
  }
});

const ExtendedBlockquote = Blockquote.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      outlined: {
        default: true,
        renderHTML: (attributes) => {
          return {
            class: 'outlined-block'
          };
        },
        parseHTML: () => ({
          outlined: true
        })
      }
    };
  }
});

const ExtendedTable = Table.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      outlined: {
        default: true,
        renderHTML: (attributes) => {
          return {
            class: 'outlined-block'
          };
        },
        parseHTML: () => ({
          outlined: true
        })
      }
    };
  }
});

const ExtendedTableRow = TableRow.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      outlined: {
        default: true,
        renderHTML: (attributes) => {
          return {
            class: 'outlined-block'
          };
        },
        parseHTML: () => ({
          outlined: true
        })
      }
    };
  }
});

const ExtendedTableHeader = TableHeader.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      outlined: {
        default: true,
        renderHTML: (attributes) => {
          return {
            class: 'outlined-block'
          };
        },
        parseHTML: () => ({
          outlined: true
        })
      }
    };
  }
});

const ExtendedTableCell = TableCell.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      outlined: {
        default: true,
        renderHTML: (attributes) => {
          return {
            class: 'outlined-block'
          };
        },
        parseHTML: () => ({
          outlined: true
        })
      }
    };
  }
});


const Tiptap = ({ body, setBody, isTournament,isSystemEmail, style, isRtl, placeholder, 
  setImages, currentBlog , setValue, name, setUpdatedContent}) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState('image');
  const [dialogValue, setDialogValue] = useState('');
  const [isFullScreen, setIsFullScreen] = useState(false);

  const extensions = [
    Embed,
    Placeholder.configure({
      placeholder: ({ node }) => {
        if (node.type.name === 'Heading') {
          return 'What’s the title?';
        }
        return placeholder ?? 'Can you add some further context?';
      }
    }),
    Color.configure({ types: [TextStyle.name, ListItem.name] }),
    Underline,
    Subscript,
    Superscript,
    TextStyle,
    ExtendedHeading,
    ExtendedBlockquote,
    TextAlign.configure({
      types: ['heading', 'paragraph', 'image', 'video'],
      defaultAlignment: isRtl ? 'right' : 'left'

    }),
    ExtendedImage,
    CustomLink.configure({
      openOnClick: true,
      validate(url) {
        return url.startsWith('https://') || url.startsWith('http://');
      }
    }).extend({
      inclusive: false
    }),
    Video,
    ExtendedYoutube,
    File,
    StarterKit.configure({
      bulletList: {
        keepMarks: true,
        keepAttributes: false
      },
      orderedList: {
        keepMarks: true,
        keepAttributes: false
      },
      codeBlock: {
        HTMLAttributes: {
          class: 'code-block outlined-block'
        }
      },
      code: {
        HTMLAttributes: {
          class: 'bg-[#edeff1] outlined-block'
        }
      }
    }),
    Highlight.configure({
      multicolor: true
    }),
    BulletList,
    ListItem,
    FontFamily.configure({
      types: ['textStyle']
    }),
    // FileHandler.configure({
    //   allowedMimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp'],
    //   onDrop: (currentEditor, files, pos) => {
    //     files.forEach((file) => {
    //       const fileReader = new FileReader();
    //       fileReader.readAsDataURL(file);
    //       fileReader.onload = () => {
    //         currentEditor
    //           .chain()
    //           .insertContentAt(pos, {
    //             type: 'image',
    //             attrs: {
    //               src: fileReader.result,
    //               alt: file.name,
    //               class: 'outlined-block'
    //             }
    //           })
    //           .focus()
    //           .run();
    //       };
    //     });
    //   },
    //   onPaste: (currentEditor, files, htmlContent) => {
    //     files.forEach((file) => {
    //       if (htmlContent) {
    //         return false;
    //       }
    //       const fileReader = new FileReader();
    //       fileReader.readAsDataURL(file);
    //       fileReader.onload = () => {
    //         currentEditor
    //           .chain()
    //           .insertContentAt(currentEditor.state.selection.anchor, {
    //             type: 'image',
    //             attrs: {
    //               src: fileReader.result,
    //               alt: file.name,
    //               class: 'outlined-block'
    //             }
    //           })
    //           .focus()
    //           .run();
    //       };
    //     });
    //   }
    // }),
    Iframe,
    FileUpload,
    Audio,
    TabExtension,
    SearchReplace,
    ExtendedTable.configure({
      resizable: true
    }),
    ExtendedTableRow,
    ExtendedTableHeader,
    ExtendedTableCell,
    ExtendedParagraph,
    ExtendedDocument,
    CodeBlock.configure({
      languageClassPrefix: 'language-',
      exitOnTripleEnter: false,
      exitOnArrowDown: false,
      HTMLAttributes: {
        class: 'my-custom-class',
      },
    })
  ];

  const editor = useEditor({
    extensions: [...extensions],
    content: body,
  //   content: `
  //   <p>This is a basic example of implementing images. Drag to re-order.</p>
  //   <img src="https://placehold.co/800x400" />
  //   <img src="https://placehold.co/800x400/6A00F5/white" />
  // `,
    onCreate: ({ editor }) => {
      const editorElement = editor.view.dom;
      editorElement.setAttribute('spellcheck', 'true');
      editorElement.setAttribute('autocomplete', 'off');
      editorElement.setAttribute('autocapitalize', 'off');

      editorElement.addEventListener('keydown', (event) => {
        if (event.key === 'Tab') {
          event.preventDefault();
          editor.commands.insertContent('    ');
        }
      });
    },
    onUpdate: ({ editor }) => setBody(editor.getHTML())
  });

  const handleDialogClose = () => {
    setDialogOpen(false);
  };


  const handleDialogSubmit = (value) => {
    const isYoutubeUrl = (url) =>
      /^(?:https?:\/\/)?(?:www\.)?(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))((\w|-){11})(?:\S+)?$/.test(url);

    const isImageUrl = (url) => /\.(jpg|jpeg|png|gif|bmp|svg|webp)$/i.test(url);

    const getAltFromUrl = (url) => {
      const parts = url.split('/');
      const filename = parts[parts.length - 1];
      const alt = filename.split('.')[0];
      return alt;
    };

    if (dialogType === 'image') {
      if (isImageUrl(value)) {
        const altText = getAltFromUrl(value);
        editor?.chain().focus().setImage({ src: value, alt: altText }).run();
      } else {
        console.error('Invalid image URL');
      }
    } else if (dialogType === 'link') {
      editor?.chain().focus().extendMarkRange('link').setLink({ href: value, class: 'link_url outlined-block' }).run();
    } else if (dialogType === 'video') {
      if (isYoutubeUrl(value)) {
        editor?.chain().focus().setYoutubeVideo({ src: value }).run();
      } else {
        editor?.chain().focus().setVideo({ src: value }).run();
      }
    } else if (dialogType === 'iframe') {
      const isHTML = value.startsWith('<iframe');
      editor
        ?.chain()
        .focus()
        .setIframe({ html: isHTML ? value : undefined, url: isHTML ? undefined : value })
        .run();
    } else if (dialogType === 'audio') {
      editor?.chain().focus().setAudio({ src: value }).run();
    } else if (dialogType === 'file') {
      // editor?.chain().focus().setEmbed({ src: value, type: 'other' }).run();
      const isImageUrl = /\.(jpg|jpeg|png|gif|bmp|svg|webp)$/i.test(value);
      if (isImageUrl) {
        const altText = getAltFromUrl(value);
        editor?.chain().focus().setImage({ src: value, alt: altText }).run();
      } else {
        editor?.chain().focus().setEmbed({ src: value, type: 'other' }).run();
      }
    }
    setDialogOpen(false);
  };

  const openDialog = (type, initialValue = '') => {
    setDialogType(type);
    setDialogValue(initialValue);
    setDialogOpen(true);
  };

  useEffect(() => {
    if (isFullScreen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
  }, [isFullScreen]);

  useEffect(() => {
    if (editor && body && editor.getHTML() !== body) {
      editor.commands.setContent(body, true);
    }
  }, [body, editor]);

  const [isEditing, setIsEditing] = useState(false);
  const [htmlOutput, setHtmlOutput] = useState('');
  useEffect(() => {
    if (editor) {
      const jsonContent = editor.getJSON();
      const html = generateHTML(jsonContent, [
        ExtendedDocument,
        ExtendedParagraph,
        Text,
        Bold,
        ExtendedHeading,
        Placeholder,
        Color,
        ListItem,
        TextStyle,
        Underline,
        Highlight,
        BulletList,
        FontFamily,
        // FileHandler,
        Subscript,
        Superscript,
        TextAlign,
        ExtendedBlockquote,
        ExtendedImage,
        // Image,
        CustomLink,
        Video,
        ExtendedYoutube,
        File,
        StarterKit,
        Image.configure({
          inline: false,
          allowBase64: true,
        }),
        TabExtension,
        Audio,
        Iframe,
        FileUpload,
        ExtendedTable,
        ExtendedTableRow,
        ExtendedTableHeader,
        ExtendedTableCell
      ]);
      setHtmlOutput(html);
    }
  }, [editor, ]);

  const [htmlDialogOpen, setHtmlDialogOpen] = useState(false);
  const [buttonText, setButtonText] = useState('Copy HTML');
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  const handleHtmlDialogOpen = () => {
    setHtmlDialogOpen(true);
  };

  const handleHtmlDialogClose = () => {
    setHtmlDialogOpen(false);
  };

  useEffect(() => {
    // editor?.chain()?.focus()?.setImage({ src: "https://s3.me-central-1.amazonaws.com/gms3storage/Blogs/Blog_helw_1745928217.680148_clan-img.png?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAQSOI4M77QZA6ZLKF%2F20250429%2Fme-central-1%2Fs3%2Faws4_request&X-Amz-Date=20250429T171005Z&X-Amz-Expires=86400&X-Amz-SignedHeaders=host&X-Amz-Signature=adc09572bffc79c5176152b95da10821f0ec59f3647d1ff0f8e2e788b2d061b4", alt: 'Your alt text' })?.run();
  
  
  }, [])

  // useEffect(() => {
  //   if (!editor || !currentBlog) return;
  
  //   // Set stripped content without images
  //   const strippedContent = currentBlog.content.replace(
  //     /<img([^>]*?)src=""([^>]*?)alt="([^"]+)"([^>]*?)>/g,
  //     ''
  //   );
  
  //   editor.commands.setContent(strippedContent);
  
  //   // Delay image injection to next tick to ensure DOM/content is fully ready
  //   setTimeout(() => {
  //     const container = document.createElement('div');
  //     container.innerHTML = currentBlog.content;
  
  //     const imgElements = container.querySelectorAll('img[alt]');
  //     imgElements.forEach((img) => {
  //       const alt = img.getAttribute('alt');
  //       const src = currentBlog.images?.[alt];
  //       if (src) {
  //         editor.commands.insertContent({
  //           type: 'image',
  //           attrs: { src, alt },
  //         });
  //       }
  //     });
  //   }, 0);
  // }, [editor, currentBlog]);
  
  function injectImageSrcs(html, images = {}) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    const imgs = doc.querySelectorAll('img[alt]');
  
    imgs.forEach((img) => {
      const alt = img.getAttribute('alt');
      const newSrc = images?.[alt];
      if (alt && newSrc) {
        img.setAttribute('src', newSrc);
      }
    });
  
    return doc.body.innerHTML;
  }

// Generates updated HTML with correct image srcs
const updatedContent = useMemo(() => {
  if (!currentBlog) return '';
  return injectImageSrcs(currentBlog.content, currentBlog.images);
}, [currentBlog]);

// Updates form value (if using react-hook-form)
useEffect(() => {

  if (updatedContent && setValue && name) {
    setValue('content', updatedContent);
    setUpdatedContent(updatedContent)

  }
}, [updatedContent, setValue, name]);

// Updates editor content (this is what was missing!)
useEffect(() => {
  if (editor && updatedContent) {
    const currentHTML = editor.getHTML();
    if (currentHTML !== updatedContent) {
      editor.commands.setContent(updatedContent, true);
    }
  }
}, [editor, updatedContent]);


  const handleCopyHtml = () => {
    navigator.clipboard
      .writeText(htmlOutput)
      .then(() => {
        console.log('HTML copied to clipboard');
        setButtonText('Copied');
        setIsButtonDisabled(true);
        setTimeout(() => {
          setButtonText('Copy HTML');
          setIsButtonDisabled(false);
        }, 2000);
      })
      .catch((err) => {
        console.error('Failed to copy HTML: ', err);
      });
  };

  const [searchTerm, setSearchTerm] = useState('');
  const [replaceTerm, setReplaceTerm] = useState('');

  const handleSearchAndReplace = () => {
    if (editor?.commands.searchAndReplace) {
      console.log('Editor State Before:', editor.state);
      editor.commands.searchAndReplace({ searchTerm, replaceTerm });
      console.log('Editor State After:', editor.state);
    }
  };

  const handleClearHighlights = () => {
    if (editor?.commands.clearHighlights) {
      console.log('Clearing Highlights');
      editor.commands.clearHighlights();
    }
    setSearchTerm('');
    setReplaceTerm('');
  };

  return (
    <>
      {(!isTournament && !isSystemEmail) && <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <TextField label="Search Term" value={searchTerm ?? ''} onChange={(e) => setSearchTerm(e.target.value || null)} />
        <TextField label="Replace Term" value={replaceTerm ?? ''} onChange={(e) => setReplaceTerm(e.target.value || null)} />
        <Button variant="contained" onClick={handleSearchAndReplace}>
          {/* Find Or  */}
          Replace
        </Button>
        <Button variant="outlined" onClick={handleClearHighlights}>
          Clear
        </Button>
      </Box>}
      <Box
        sx={{
          border: 'rgba(145, 158, 171, 0.2) 1px solid',
          width: isFullScreen ? '100vw' : '100%',
          height: isFullScreen ? '100vh' : 'auto',
          position: isFullScreen ? 'fixed' : 'relative',
          top: isFullScreen ? 0 : 'auto',
          left: isFullScreen ? 0 : 'auto',
          backgroundColor: isFullScreen ? 'white' : 'transparent',
          zIndex: isFullScreen ? 1300 : 'auto',
          padding: isFullScreen ? 2 : 0,
          overflow: isFullScreen ? 'auto' : 'visible',
          borderRadius:'8px'
        }}
        style={style}
      >
        <MenuBar
        setImages={setImages}
          editor={editor}
          openDialog={openDialog}
          dialogValue={dialogValue}
          setDialogValue={setDialogValue}
          isFullScreen={isFullScreen}
          setIsFullScreen={setIsFullScreen}
          handleHtmlDialogOpen={handleHtmlDialogOpen}
          isTournament={isTournament}
          isSystemEmail={isSystemEmail}
        />
        <EditorContent editor={editor} />
        <InputDialog
          open={dialogOpen}
          onClose={handleDialogClose}
          onSubmit={handleDialogSubmit}
          type={dialogType}
          value={dialogValue}
          setValue={setDialogValue}
        />
      </Box>
     {(!isTournament || !isSystemEmail)&& <Dialog open={htmlDialogOpen} onClose={handleHtmlDialogClose} fullWidth maxWidth="md">
        <DialogTitle>Generated HTML</DialogTitle>
        <DialogContent>
          {isEditing ? (
            <TextField
              fullWidth
              multiline
              rows={10}
              value={htmlOutput}
              onChange={(e) => {
                const newHtml = e.target.value;
                setHtmlOutput(newHtml);
                editor?.commands.setContent(newHtml, false);
              }}
            />
          ) : (
            <div>{htmlOutput}</div>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCopyHtml} disabled={isButtonDisabled}>
            {buttonText}
          </Button>
          <Button onClick={() => setIsEditing(!isEditing)} variant="contained">
            {isEditing ? 'Save' : 'Edit'}
          </Button>
          <Button onClick={handleHtmlDialogClose} variant="contained">
            Close
          </Button>
        </DialogActions>
      </Dialog>}
    </>
  );
};

export default Tiptap;
