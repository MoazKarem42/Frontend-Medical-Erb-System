import { Helmet } from 'react-helmet-async';
import TodoListView from '@/sections/todolist/to-do-list-view';

// ----------------------------------------------------------------------

export default function TodoListPage() {
  return (
    <>
      <Helmet>
        <title> Dashboard: To Do List</title>
      </Helmet>

      <TodoListView />
    </>
  );
}
