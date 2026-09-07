import { Node } from '@tiptap/core';



export const Audio = Node.create({
  name: 'audio',

  group: 'block',

  atom: true,

  addOptions() {
    return {
      inline: false,
      HTMLAttributes: {}
    };
  },

  addAttributes() {
    return {
      src: {
        default: null
      },
      controls: {
        default: true
      }
    };
  },

  parseHTML() {
    return [
      {
        tag: 'audio[src]',
        getAttrs: (node) => {
          const element = node;
          return {
            src: element.getAttribute('src'),
            controls: element.hasAttribute('controls')
          };
        }
      }
    ];
  },

  renderHTML({ node }) {
    return ['audio', { src: node.attrs.src, controls: node.attrs.controls, ...this.options.HTMLAttributes }];
  },

  addCommands() {
    return {
      setAudio:
        (options) =>
          ({ tr, dispatch }) => {
            const { src, controls = true } = options;
            const node = this.type.create({ src, controls });

            if (dispatch) {
              const pos = tr.selection.anchor;
              tr.insert(pos, node);
              tr.setSelection(tr.selection);
              dispatch(tr);
            }

            return true;
          }
    };
  }
});

export default Audio;
