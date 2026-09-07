import { Extension } from '@tiptap/core';

const TabExtension = Extension.create({
  name: 'tabExtension',

  addKeyboardShortcuts() {
    return {
      Tab: () => {
        this.editor.commands.insertContent('    ');
        return true;
      }
    };
  }
});

export default TabExtension;
