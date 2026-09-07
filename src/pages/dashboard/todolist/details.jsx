import { Helmet } from 'react-helmet-async';
import { useParams } from 'react-router';
import ToDoListDetailsView from '@/sections/todolist/to-do-list-details/view';

const ToDoListDetailsPage = () => {
  const params = useParams();

  const { id } = params;

  return (
    <>
      <Helmet>
        <title> Dashboard: To Do List Details</title>
      </Helmet>

      <ToDoListDetailsView {...{ id }} />
    </>
  );
};

export default ToDoListDetailsPage;
