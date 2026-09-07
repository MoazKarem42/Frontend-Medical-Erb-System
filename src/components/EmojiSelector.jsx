// components/shared/EmojiSelector.js
import { Box, useTheme } from '@mui/material';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import Iconify from './iconify';

const EmojiPicker = lazy(() => import('emoji-picker-react'));

const EmojiSelector = ({ onSelect, iconSize = 24, iconColor = 'common.secondaryColor', containerWidth = 350, containerHeight = 450, emjSize = 32 }) => {
  const [showPicker, setShowPicker] = useState(false);
  const containerRef = useRef(null);

  const theme = useTheme();

  console.log('theme theme',theme)

  const handleEmojiClick = (emojiData) => {
    onSelect(emojiData.emoji);
    setShowPicker(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef && containerRef.current && !containerRef.current.contains(e.target)) {
        setShowPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showPicker]);

  console.log('showPickershowPicker',showPicker)

  return (
    <Box position="relative" display='flex'
      sx={{
        '&  .epr_q53mwh.epr_vl50xg.epr_-3yva2a.epr_c90x4z.epr_-sisw4f.epr_mw4zr1.epr_-kg0voo.epr_iogimd.epr_wtwvf4.epr_-lzq3oa':{
          display: 'none'
        }
      }}

    >
      <Iconify
        onClick={() => setShowPicker(prev => !prev)}
        icon="fluent:emoji-24-regular"
        width={iconSize}
        sx={{ color: iconColor, cursor: 'pointer' }}
      />

      {showPicker && (
        <Box
          ref={containerRef}
          sx={{
            position: 'absolute',
            bottom: '100%',
            left: 0,
            zIndex: 10,
            // display: showPicker ? 'block' : 'none',
          }}
        >
          <Suspense fallback={<Iconify icon='eos-icons:three-dots-loading' width={30} />}>
            <EmojiPicker
              onEmojiClick={handleEmojiClick}
              width={containerWidth}
              height={containerHeight}
              size={emjSize}
              lazyLoadEmojis={true}
              theme={theme.palette.mode}
              emojiStyle='apple'
              searchPlaceholder='Search'
              skinTonesDisabled={true}
              reactionsDefaultOpen={true}
              // searchDisabled={true}
              skinTonePickerLocation='PREVIEW'
            />
          </Suspense>
        </Box>
       )}
    </Box>
  );
};

export default EmojiSelector;
