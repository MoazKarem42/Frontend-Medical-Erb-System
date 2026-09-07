/* eslint-disable arrow-body-style */
import { Node } from '@tiptap/core';



export const Video = Node.create({
  name: 'video',
  group: 'block',
  inline: false,
  atom: true,

  addOptions() {
    return {
      addPasteHandler: true,
      allowFullscreen: true,
      autoplay: false,
      height: 480,
      width: 640,
      HTMLAttributes: {},
      inline: false,
      otherVideoOptions: {}
    };
  },

  addAttributes() {
    return {
      src: {
        default: null
      },
      width: {
        default: this.options.width
      },
      height: {
        default: this.options.height
      },
      allowFullscreen: {
        default: this.options.allowFullscreen
      },
      autoplay: {
        default: this.options.autoplay
      },
      controls: {
        default: true
      },
      ...this.options.HTMLAttributes
    };
  },

  parseHTML() {
    return [
      {
        tag: 'video[src]'
      }
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      'video',
      {
        src: HTMLAttributes.src,
        width: HTMLAttributes.width || this.options.width,
        height: HTMLAttributes.height || this.options.height,
        controls: true,
        ...this.options.HTMLAttributes
      }
    ];
  },

  addCommands() {
    return {
      setVideo:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options
          });
        }
    };
  }
});

export default Video;
