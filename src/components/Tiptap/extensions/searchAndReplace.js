import { Extension } from '@tiptap/core';



const SearchReplace = Extension.create({
  name: 'searchReplace',

  defaultOptions: {
    searchTerm: null,
    replaceTerm: null
  },

  addCommands() {
    return {
      searchAndReplace:
        ({ searchTerm, replaceTerm }) =>
          ({ chain, editor, tr }) => {
            if (!searchTerm) return false;

            const regex = new RegExp(searchTerm, 'g');
            const { doc } = editor.state;
            let found = false;

            if (doc.childCount === 0) return false;

            doc.descendants((node, pos) => {
              if (node.isText) {
                const matches = Array.from(node.text.matchAll(regex));
                if (matches.length > 0) {
                  found = true;
                  matches.forEach((match) => {
                    const start = pos + (match.index || 0);
                    const end = start + match[0].length;

                    if (start >= 0 && end <= doc.nodeSize - 2) {
                      if (replaceTerm) {
                        tr = tr.insertText(replaceTerm, start, end);
                      } else {
                        tr = tr.addMark(start, end, editor.schema.marks.highlight.create());
                      }
                    }
                  });
                }
              }
            });

            if (found) {
              const newTr = editor.state.tr;
              if (newTr.steps.length) {
                editor.view.dispatch(newTr.setMeta('addToHistory', false));
              }
            }

            return found;
          },
      clearHighlights:
        () =>
          ({ editor, tr }) => {
            const { doc } = editor.state;
            let found = false;

            doc.descendants((node, pos) => {
              if (node.isText) {
                const { highlight } = editor.schema.marks;
                if (highlight) {
                  const hasHighlight = node.marks.some((mark) => mark.type === highlight);
                  if (hasHighlight) {
                    found = true;
                    tr = tr.removeMark(pos, pos + node.nodeSize, highlight);
                  }
                }
              }
            });

            if (found) {
              const newTr = editor.state.tr;
              newTr.setMeta('addToHistory', false);
              editor.view.dispatch(newTr);
            }

            return found;
          }
    };
  },

  addMarks() {
    return [
      {
        name: 'highlight',
        attrs: {
          class: {
            default: 'highlight'
          }
        },
        inclusive: true,
        parseDOM: [{ tag: 'span.highlight' }],
        toDOM() {
          return ['span', { class: 'highlight' }, 0];
        }
      }
    ];
  }
});

export default SearchReplace;
