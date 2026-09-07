/* eslint-disable react/button-has-type */
/* eslint-disable react/prop-types */
import React, { ChangeEvent, useState, useRef, useEffect } from 'react';

import { Menu, MenuItem, Tooltip, IconButton } from '@mui/material';
import { CiUndo, CiRedo, CiTextAlignLeft, CiTextAlignRight, CiTextAlignCenter, CiTextAlignJustify } from 'react-icons/ci';
import { FaRemoveFormat, FaCode, FaFont } from 'react-icons/fa';
import { IoCodeWorking, IoLink } from 'react-icons/io5';
import { RiArrowDropDownLine, RiSubscript, RiSuperscript } from 'react-icons/ri';
import { BsBlockquoteLeft, BsFileCode, BsHighlights } from 'react-icons/bs';
import { Editor } from '@tiptap/react';
import Iconify from '../iconify';



const MenuBar = ({
  editor,
  openDialog,
  dialogValue,
  setDialogValue,
  isFullScreen,
  setIsFullScreen,
  handleHtmlDialogOpen,
  isTournament,
  isSystemEmail,
  setImages
}) => {
  if (!editor) {
    return null;
  }

  const [anchorEl, setAnchorEl] = useState(null);
  const [linkAnchorEl, setLinkAnchorEl] = useState(null);
  const [linkAnchorEl2, setLinkAnchorEl2] = useState(null);
  const colorInputRef = useRef(null);
  const [, setColorInputVisible] = useState(false);

  useEffect(() => {
    const currentLink = editor.getAttributes('link').href;
    setDialogValue(currentLink || '');
  }, [editor, editor?.state.selection, setDialogValue]);

  const handleColorInputClick = () => {
    setColorInputVisible(true);
    colorInputRef.current?.click();
  };

  const [selectedFont, setSelectedFont] = useState(
    editor.isActive('textStyle') ? editor.getAttributes('textStyle').fontFamily : ''
  );
  const open = Boolean(anchorEl);
  const linkMenuOpen2 = Boolean(linkAnchorEl2);
  const fileInputRef = useRef(null);

  const applyTextAlign = (alignment) => {
    editor.chain().focus().setTextAlign(alignment).run();
    editor.chain().focus().updateAttributes('image', { textAlign: alignment }).run();
    editor.chain().focus().updateAttributes('video', { textAlign: alignment }).run();
    editor.chain().focus().updateAttributes('fileUpload', { textAlign: alignment }).run();
  };

  const handleFontChange = (font) => {
    if (font === '') {
      editor.chain().focus().unsetFontFamily().run();
    } else {
      editor.chain().focus().setFontFamily(font).run();
    }
    setSelectedFont(font);
    handleClose();
  };

  const handleFileUpload = (event) => {
    const files = event.target.files;
    setImages && setImages((prevImages) => [...prevImages, {
      // [Object.values(files)?.[0]?.name]:
      //   Object.values(files)?.[0]

      name: Object.values(files)?.[0]?.name,
      value: Object.values(files)?.[0]

    }]);
    if (files && files.length > 0) {
      Array.from(files).forEach((file) => {
        const fileReader = new FileReader();
        fileReader.readAsDataURL(file);
        fileReader.onload = () => {
          const src = fileReader.result;
          const fileType = file.type.split('/')[0];
          let type;
          let attributes = {};

          switch (fileType) {
            case 'image':
              type = 'image';
              attributes = { alt: file.name };
              break;
            case 'video':
              type = 'video';
              attributes = { controls: true, width: 560, height: 315 };
              break;
            case 'audio':
              type = 'audio';
              attributes = { controls: true };
              break;
            case 'application':
              if (file.type.includes('pdf')) {
                type = 'pdf';
                attributes = { width: 560, height: 315 };
              } else if (file.type.includes('msword')) {
                type = 'word';
                attributes = { width: 560, height: 315 };
              } else if (file.type.includes('vnd.ms-excel')) {
                type = 'excel';
                attributes = { width: 560, height: 315 };
              } else {
                type = 'other';
                attributes = { width: 560, height: 315 };
              }
              break;
            default:
              type = 'other';
              attributes = { width: 560, height: 315 };
          }

          editor.chain().focus().setEmbed({ src, type, attributes }).run();
        };
      });
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleLinkMenuClick = (event) => {
    setLinkAnchorEl(event.currentTarget);
  };
  const handleLinkMenuClick2 = (event) => {
    setLinkAnchorEl2(event.currentTarget);
  };

  const handleInsertLink = () => {
    openDialog('link');
    handleClose();
  };

  const handleEditLink = () => {
    const previousUrl = editor.getAttributes('link').href;
    openDialog('link', previousUrl || '');
    handleClose();
  };

  const handleRemoveLink = () => {
    editor.chain().focus().extendMarkRange('link').unsetLink().run();
    setDialogValue('');
    handleClose();
  };

  const handleClose = () => {
    setAnchorEl(null);
    setLinkAnchorEl(null);
    setLinkAnchorEl2(null);
  };

  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
  };

  return (
    <div className="menu-bar" style={{ textAlign: 'left', width: '100%' }}>
      {/* FONTS */}
      {/* {(!isTournament && !isSystemEmail) && < >
        <Tooltip title="Font Family" placement={isFullScreen ? 'left' : 'top'}>
          <span style={{ marginRight: '2px' }}>
            <IconButton
              aria-controls={open ? 'font-menu' : undefined}
              aria-haspopup="true"
              onClick={handleClick}
              sx={{ fontSize: 12, minWidth: 'fit-content', color: '#000', '&:hover': { background: 'transparent' } }}
            >
              <FaFont /> <RiArrowDropDownLine />
            </IconButton>
            <Menu id="font-menu" anchorEl={anchorEl} open={open} onClose={handleClose}>
              <MenuItem selected={selectedFont === ''} onClick={() => handleFontChange('')}>
                None
              </MenuItem>
              <MenuItem selected={selectedFont === 'Inter'} onClick={() => handleFontChange('Inter')}>
                Inter
              </MenuItem>
              <MenuItem selected={selectedFont === 'Comic Sans MS, Comic Sans'} onClick={() => handleFontChange('Comic Sans MS, Comic Sans')}>
                Comic Sans
              </MenuItem>
              <MenuItem selected={selectedFont === 'serif'} onClick={() => handleFontChange('serif')}>
                Serif
              </MenuItem>
              <MenuItem selected={selectedFont === 'monospace'} onClick={() => handleFontChange('monospace')}>
                Monospace
              </MenuItem>
              <MenuItem selected={selectedFont === 'cursive'} onClick={() => handleFontChange('cursive')}>
                Cursive
              </MenuItem>
            </Menu>
          </span>
        </Tooltip>
        <Tooltip title="Remove format">
          <span>
            <button type='button' onClick={() => editor.chain().focus().clearNodes().run()}>
              <FaRemoveFormat />
            </button>
          </span>
        </Tooltip>

      </>} */}

      <Tooltip title="Bold">
        <span>
          <button type='button'
            onClick={() => editor.chain().focus().toggleBold().run()}
            disabled={!editor.can().chain().focus().toggleBold().run()}
            className={editor.isActive('bold') ? 'is-active' : ''}
          >
            <Iconify icon='ooui:bold-b' />
          </button>
        </span>
      </Tooltip>
      <Tooltip title="Italic">
        <span>
          <button type='button'
            onClick={() => editor.chain().focus().toggleItalic().run()}
            disabled={!editor.can().chain().focus().toggleItalic().run()}
            className={editor.isActive('italic') ? 'is-active' : ''}
          >
            <Iconify icon='fe:italic' />
          </button>
        </span>
      </Tooltip>
      <Tooltip title="Underline">
        <span>
          <button type='button'
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            disabled={!editor.can().chain().focus().toggleUnderline().run()}
            className={editor.isActive('underline') ? 'is-active' : ''}
          >
            <Iconify icon='humbleicons:underline' />
          </button>
        </span>
      </Tooltip>
      <Tooltip title="Strike through">
        <span>
          <button type='button'
            onClick={() => editor.chain().focus().toggleStrike().run()}
            disabled={!editor.can().chain().focus().toggleStrike().run()}
            className={editor.isActive('strike') ? 'is-active' : ''}
          >
            <Iconify icon='tabler:strikethrough' />
          </button>
        </span>
      </Tooltip>

      {(!isTournament && !isSystemEmail) && <>
        <Tooltip title="Blockquote">
          <span>
            <button type='button'
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
              disabled={!editor.can().chain().focus().toggleBlockquote().run()}
              className={editor.isActive('blockquote') ? 'is-active' : ''}
            >
              <BsBlockquoteLeft />
            </button>
          </span>
        </Tooltip>
        <div className="w-[1px] h-5 bg-gray-400" />
        <Tooltip title="Subscript">
          <span>
            <button
              onClick={() => editor.chain().focus().toggleSubscript().run()}
              disabled={!editor.can().chain().focus().toggleSubscript().run()}
              className={editor.isActive('subscript') ? 'is-active' : ''}
            >
              <RiSubscript />
            </button>
          </span>
        </Tooltip>
        <Tooltip title="Superscript">
          <span>
            <button type='button'
              onClick={() => editor.chain().focus().toggleSuperscript().run()}
              disabled={!editor.can().chain().focus().toggleSuperscript().run()}
              className={editor.isActive('superscript') ? 'is-active' : ''}
            >
              <RiSuperscript />
            </button>
          </span>
        </Tooltip>
        <div className="w-[1px] h-5 bg-gray-400" />
        <Tooltip title="Paragraph">
          <span>
            <button onClick={() => editor.chain().focus().setParagraph().run()} className={editor.isActive('paragraph') ? 'is-active' : ''}>
              P
            </button>
          </span>
        </Tooltip>
        <Tooltip title="Heading 1">
          <span>
            <button type='button'
              onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
              className={editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}
            >
              h1
            </button>
          </span>
        </Tooltip>
        <Tooltip title="Heading 2">
          <span>
            <button
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
              className={editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}
            >
              h2
            </button>
          </span>
        </Tooltip>
        <Tooltip title="Heading 3">
          <span>
            <button type='button'
              onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
              className={editor.isActive('heading', { level: 3 }) ? 'is-active' : ''}
            >
              h3
            </button>
          </span>
        </Tooltip>
        <Tooltip title="Heading 4">
          <span>
            <button
              onClick={() => editor.chain().focus().toggleHeading({ level: 4 }).run()}
              className={editor.isActive('heading', { level: 4 }) ? 'is-active' : ''}
            >
              h4
            </button>
          </span>
        </Tooltip>
        <Tooltip title="Heading 5">
          <span>
            <button type='button'
              onClick={() => editor.chain().focus().toggleHeading({ level: 5 }).run()}
              className={editor.isActive('heading', { level: 5 }) ? 'is-active' : ''}
            >
              h5
            </button>
          </span>
        </Tooltip>
        <Tooltip title="Heading 6">
          <span>
            <button type='button'
              onClick={() => editor.chain().focus().toggleHeading({ level: 6 }).run()}
              className={editor.isActive('heading', { level: 6 }) ? 'is-active' : ''}
            >
              h6
            </button>
          </span>
        </Tooltip>
      </>}
      <div className="w-[1px] h-5 bg-gray-400" />
      <Tooltip title="Bullet list">
        <span>
          <button type='button'
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={editor.isActive('bulletList') ? 'is-active' : ''}
          >
            <Iconify icon='ci:list-unordered' />

          </button>
        </span>
      </Tooltip>
      <Tooltip title="Ordered list">
        <span>
          <button type='button'
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={editor.isActive('orderedList') ? 'is-active' : ''}
          >
            <Iconify icon='ant-design:ordered-list-outlined' />
          </button>
        </span>
      </Tooltip>
      <div className="w-[1px] h-5 bg-gray-400" />
      <Tooltip title="Align Left">
        <span>
          <button type='button' onClick={() => applyTextAlign('left')} className={editor.isActive({ textAlign: 'left' }) ? 'is-active' : ''}>
            <CiTextAlignLeft />
          </button>
        </span>
      </Tooltip>
      <Tooltip title="Align Center">
        <span>
          <button type='button' onClick={() => applyTextAlign('center')} className={editor.isActive({ textAlign: 'center' }) ? 'is-active' : ''}>
            <CiTextAlignCenter />
          </button>
        </span>
      </Tooltip>
      <Tooltip title="Align Right">
        <span>
          <button type='button' onClick={() => applyTextAlign('right')} className={editor.isActive({ textAlign: 'right' }) ? 'is-active' : ''}>
            <CiTextAlignRight />
          </button>
        </span>
      </Tooltip>

      {/* {
        (!isTournament && !isSystemEmail) && <>
          <Tooltip title="Align Justify">
            <span>
              <button type='button' onClick={() => applyTextAlign('justify')} className={editor.isActive({ textAlign: 'justify' }) ? 'is-active' : ''}>
                <CiTextAlignJustify />
              </button>
            </span>
          </Tooltip>
          <div className="w-[1px] h-5 bg-gray-400" />
          <Tooltip title="Inline code">
            <span>
              <button type='button'
                onClick={() => editor.chain().focus().toggleCode().run()}
                disabled={!editor.can().chain().focus().toggleCode().run()}
                className={editor.isActive('code') ? 'is-active' : ''}
              >
                <IoCodeWorking />
              </button>
            </span>
          </Tooltip>
          <Tooltip title="Code block">
            <span>
              <button type='button'
                onClick={() => editor.chain().focus().toggleCodeBlock().run()}
                className={editor.isActive('codeBlock') ? 'is-active' : ''}
              >
                <FaCode />
              </button>
            </span>
          </Tooltip>
        </>
      } */}

      <div className="w-[1px] h-5 bg-gray-400" />
      <Tooltip title="Insert Link URL" placement={isFullScreen ? 'left' : 'top'}>
        <span>
          <IconButton onClick={handleLinkMenuClick} sx={{ color: '#000', '&:hover': { background: 'transparent' } }}>
            <Iconify icon='line-md:link' />
          </IconButton>
          <Menu id="links-menu" anchorEl={linkAnchorEl} open={Boolean(linkAnchorEl)} onClose={handleClose}>
            {!dialogValue && <MenuItem onClick={handleInsertLink}>Insert Link URL</MenuItem>}
            {dialogValue && (
              <>
                <MenuItem onClick={handleEditLink}>Edit Link URL</MenuItem>
                <MenuItem onClick={handleRemoveLink}>Remove Link</MenuItem>
              </>
            )}
          </Menu>
        </span>
      </Tooltip>


      {(!isTournament && !isSystemEmail) && <>
        <Tooltip title="Insert Link" placement={isFullScreen ? 'right' : 'top'}>
          <span>
            <IconButton onClick={handleLinkMenuClick2} sx={{ color: '#000', '&:hover': { background: 'transparent' } }}>
              <IoLink />
            </IconButton>
            <Menu id="links-menu2" anchorEl={linkAnchorEl2} open={linkMenuOpen2} onClose={handleClose}>
              <MenuItem
                onClick={() => {
                  openDialog('image');
                  handleClose();
                }}
              >
                Insert Image URL
              </MenuItem>
              <MenuItem
                onClick={() => {
                  openDialog('video');
                  handleClose();
                }}
              >
                Insert Video URL
              </MenuItem>
              <MenuItem
                onClick={() => {
                  openDialog('audio');
                  handleClose();
                }}
              >
                Insert Audio URL
              </MenuItem>
              <MenuItem
                onClick={() => {
                  openDialog('file');
                  handleClose();
                }}
              >
                Insert File URL
              </MenuItem>
            </Menu>
          </span>
        </Tooltip>
        <Tooltip title="Insert iframe">
          <span>
            <button type='button' onClick={() => openDialog('iframe')}>
              <BsFileCode />
            </button>
          </span>
        </Tooltip>
        <Tooltip title="Upload File">
          <span>
            <button type='button' onClick={triggerFileInput}>
              <Iconify icon='mdi-light:upload' />
            </button>
            <input ref={fileInputRef} type="file"
              // multiple
              accept=".jpg,.jpeg,.png,.gif"
              //  accept=".jpg,.jpeg,.png,.gif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.rar,.mp3,.mp4,.wav"
              style={{ display: 'none' }} onChange={handleFileUpload} />
          </span>
        </Tooltip>
        <div className="w-[1px] h-5 bg-gray-400" />
        {/* Colors */}
        <Tooltip title="Color" placement="top">
          <input
            type="color"
            style={{
              cursor: 'pointer',
              outline: 'none',
              border: 'none',
              width: '35px',
              height: '30px'
            }}
            onInput={(event) => editor.chain().focus().setColor(event.target.value).run()}
            value={editor.getAttributes('textStyle').color || '#000000'}
            data-testid="setColor"
          />
        </Tooltip>
        <Tooltip title="Highlight" placement="top">
          <span style={{ position: 'relative', width: 'fit-content' }}>
            <IconButton onClick={handleColorInputClick} className={editor.isActive('highlight') ? 'is-active' : ''}>
              <BsHighlights />
            </IconButton>
            <input
              ref={colorInputRef}
              type="color"
              style={{
                visibility: 'hidden',
                position: 'absolute',
                top: '0px',
                right: '100px',
                cursor: 'pointer',
                outline: 'none',
                border: 'none',
                width: '35px',
                height: '35px'
              }}
              onInput={(event) => {
                editor.chain().focus().toggleHighlight({ color: event.target.value }).run();
                setColorInputVisible(false);
              }}
              onBlur={() => setColorInputVisible(false)}
              value={editor.getAttributes('highlight').color || '#FFFF00'}
            />
          </span>
        </Tooltip>
        <div className="w-[1px] h-5 bg-gray-400" />
        <Tooltip title="Undo">
          <span>
            <button type='button' onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().chain().focus().undo().run()}>
              <CiUndo />
            </button>
          </span>
        </Tooltip>
        <Tooltip title="Redo">
          <span>
            <button type='button' onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().chain().focus().redo().run()}>
              <CiRedo />
            </button>
          </span>
        </Tooltip>
        <Tooltip title="Toggle Fullscreen">
          <IconButton onClick={toggleFullScreen} sx={{ color: '#000', '&:hover': { background: 'transparent' } }}>
            {isFullScreen ? <Iconify icon='ant-design:fullscreen-exit-outlined' /> : <Iconify icon='ant-design:fullscreen-outlined' />}
          </IconButton>
        </Tooltip>
        <Tooltip title="Show HTML">
          <span>
            <IconButton onClick={handleHtmlDialogOpen} sx={{ color: '#000', '&:hover': { background: 'transparent' } }}>
              <Iconify icon='ant-design:code-outlined' />
            </IconButton>
          </span>
        </Tooltip>{' '}
        <Tooltip title="Table Options" placement={isFullScreen ? 'right' : 'top'}>
          <IconButton
            aria-controls={open ? 'table-menu' : undefined}
            aria-haspopup="true"
            onClick={handleClick}
            sx={{ color: '#000', '&:hover': { background: 'transparent' } }}
          >
            <Iconify icon='si:table-line' />
          </IconButton>
        </Tooltip>
        <Menu id="table-menu" anchorEl={anchorEl} open={open} onClose={handleClose}>
          <MenuItem
            onClick={() => {
              editor.chain().focus().insertTable({ rows: 3, cols: 3 }).run();
              handleClose();
            }}
          >
            Insert Table
          </MenuItem>
          <MenuItem
            onClick={() => {
              editor.chain().focus().addColumnBefore().run();
              handleClose();
            }}
          >
            Add Column Before
          </MenuItem>
          <MenuItem
            onClick={() => {
              editor.chain().focus().addColumnAfter().run();
              handleClose();
            }}
          >
            Add Column After
          </MenuItem>
          <MenuItem
            onClick={() => {
              editor.chain().focus().deleteColumn().run();
              handleClose();
            }}
          >
            Delete Column
          </MenuItem>
          <MenuItem
            onClick={() => {
              editor.chain().focus().addRowBefore().run();
              handleClose();
            }}
          >
            Add Row Before
          </MenuItem>
          <MenuItem
            onClick={() => {
              editor.chain().focus().addRowAfter().run();
              handleClose();
            }}
          >
            Add Row After
          </MenuItem>
          <MenuItem
            onClick={() => {
              editor.chain().focus().deleteRow().run();
              handleClose();
            }}
          >
            Delete Row
          </MenuItem>
          <MenuItem
            onClick={() => {
              editor.chain().focus().deleteTable().run();
              handleClose();
            }}
          >
            Delete Table
          </MenuItem>
        </Menu> 
      </>}
    </div>
  );
};

export default MenuBar;
