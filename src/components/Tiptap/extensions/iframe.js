import { Node } from '@tiptap/core';



export default Node.create({
  name: 'iframe',

  group: 'block',

  atom: true,

  addOptions() {
    return {
      allowFullscreen: true,
      HTMLAttributes: {
        class: 'iframe-wrapper'
      }
    };
  },

  addAttributes() {
    return {
      src: {
        default: null
      },
      width: {
        default: '560'
      },
      height: {
        default: '315'
      },
      frameborder: {
        default: '0'
      },
      allow: {
        default: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
      },
      referrerpolicy: {
        default: 'strict-origin-when-cross-origin'
      },
      title: {
        default: 'YouTube video player'
      },
      allowfullscreen: {
        default: this.options.allowFullscreen,
        parseHTML: () => this.options.allowFullscreen
      }
    };
  },

  parseHTML() {
    return [
      {
        tag: 'iframe'
      }
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', this.options.HTMLAttributes, ['iframe', HTMLAttributes]];
  },

  addCommands() {
    return {
      setIframe:
        (options) =>
        ({ tr, dispatch }) => {
          let iframe;

          if (options.html) {
            const div = document.createElement('div');
            div.innerHTML = options.html;
            iframe = div.firstElementChild;

            if (!iframe || iframe.tagName !== 'IFRAME') {
              return false;
            }
          } else if (options.url) {
            iframe = document.createElement('iframe');
            iframe.setAttribute('src', options.url);
            iframe.setAttribute('width', '560');
            iframe.setAttribute('height', '315');
            iframe.setAttribute('frameborder', '0');
            iframe.setAttribute(
              'allow',
              'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
            );
            iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
            iframe.setAttribute('title', 'Embedded content');
            iframe.setAttribute('allowfullscreen', this.options.allowFullscreen.toString());
          } else {
            return false;
          }

          const attrs = {
            src: iframe.getAttribute('src'),
            width: iframe.getAttribute('width') || '560',
            height: iframe.getAttribute('height') || '315',
            frameborder: iframe.getAttribute('frameborder') || '0',
            allow: iframe.getAttribute('allow'),
            referrerpolicy: iframe.getAttribute('referrerpolicy'),
            title: iframe.getAttribute('title') || 'Embedded content',
            allowfullscreen: iframe.hasAttribute('allowfullscreen') ? 'true' : 'false'
          };

          const { selection } = tr;
          const node = this.type.create(attrs);

          if (dispatch) {
            tr.replaceRangeWith(selection.from, selection.to, node);
          }

          return true;
        }
    };
  }
});
