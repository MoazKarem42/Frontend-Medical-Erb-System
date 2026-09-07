Refactor – Users Feature
Overview

This refactor improves the structure and flow of users feature actions, focusing on modals handling, dropdown actions, and logic separation to enhance readability and maintainability.

What Was Done

Centralized all user-related dialogs into a single UsersModals component.

Controlled modal rendering using a unified modal state based on modal.type.

Supported multiple dialogs (edit, details, password, permissions) from one place.

Refactored dropdown actions to trigger clear, consistent actions instead of direct modal logic.

Moved activate/deactivate/reactivate logic into a separate logic layer.

Extracted users search and sort logic into a dedicated logic file.

Reduced duplicated handlers and simplified dropdown action flow.

Improved overall structure and clarity of users feature actions.

Result

Cleaner users feature structure

Easier extension for new actions or dialogs

Better separation of concerns

More maintainable and scalable codebase