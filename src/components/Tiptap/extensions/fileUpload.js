import { Node } from '@tiptap/core';


export default Node.create({
  name: 'embed',

  group: 'block',

  atom: true,

  addOptions() {
    return {
      HTMLAttributes: {}
    };
  },

  addAttributes() {
    return {
      src: {
        default: null
      },
      type: {
        default: null
      },
      attributes: {
        default: {}
      }
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div.embed-wrapper',
        getAttrs: (node) => {
          const element = node;
          return {
            src: element.dataset.src,
            type: element.dataset.type,
            attributes: JSON.parse(element.dataset.attributes || '{}')
          };
        }
      }
    ];
  },

  renderHTML({ node }) {
    const { src, type, attributes } = node.attrs;
    let content;

    switch (type) {
      case 'image':
        content = ['img', { src, ...attributes }];
        break;
      case 'audio':
        content = ['audio', { src, ...attributes, controls: true }];
        break;
      case 'video':
        content = ['video', { src, ...attributes, controls: true }];
        break;
      case 'pdf':
        content = ['iframe', { src, ...attributes }];
        break;
      case 'word':
        content = ['iframe', { src, ...attributes }];
        break;
      case 'excel':
        content = ['iframe', { src, ...attributes }];
        break;
      case 'other':
        content = ['embed', { src, ...attributes }];
        break;
      default:
        content = ['div', { ...attributes, innerHTML: 'Unsupported embed type' }];
    }

    return ['div', { class: 'embed-wrapper outlined-block' }, content];
  },

  addCommands() {
    return {
      setEmbed:
        (options) =>
        ({ tr, dispatch }) => {
          const node = this.type.create({
            src: options.src,
            type: options.type,
            attributes: options.attributes || {}
          });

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
