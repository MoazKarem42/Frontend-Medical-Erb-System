// extensions/embed.js
import { Node } from '@tiptap/core';

export const Embed = Node.create({
  name: 'embed',

  group: 'block',

  draggable: true,

  addAttributes() {
    return {
      src: {
        default: null,
      },
      type: {
        default: 'other',
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-embed-type]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    if (!HTMLAttributes.src) {
      return ['div', { 'data-embed-type': 'invalid' }, 'Invalid embed'];
    }

    if (HTMLAttributes.type === 'other') {
      return [
        'div',
        {
          'data-embed-type': 'other',
          class: 'embed-wrapper outlined-block',
          contenteditable: 'false',
          draggable: 'true',
        },
        ['a', { href: HTMLAttributes.src, target: '_blank', rel: 'noopener noreferrer' }, HTMLAttributes.src],
      ];
    }

    return [
      'div',
      {
        class: 'embed-wrapper outlined-block',
        contenteditable: 'false',
        draggable: 'true',
        'data-embed-type': HTMLAttributes.type,
      },
      ['div', {}, 'Unsupported embed type'],
    ];
  },

  addCommands() {
    return {
      setEmbed:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          });
        },
    };
  },
});
