import HttpHelpers from '../helpers';

const ToDoListApiEndpoints = {
  addTask: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('tasks/create_task/', data);
  },

  updateTask: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('tasks/update_task/', data);
  },

  getAllToDoList: (params) =>
    HttpHelpers.authenticatedAxios
      .get('tasks/list_tasks/', { params })
      .then((response) => response.data),

  getAllToDoListGrid: (params) =>
    HttpHelpers.authenticatedAxios
      .get('tasks/list_tasks_grid/', { params })
      .then((response) => response.data),

  getToDoDetails: (params) =>
    HttpHelpers.authenticatedAxios
      .get('tasks/view_task/', { params })
      .then((response) => response.data),

  deleteTask: (key, dataObj) => {
    const data = { key, ...dataObj };
    return HttpHelpers.authenticatedAxios.post('tasks/delete_task/', data);
  },
};

export default ToDoListApiEndpoints;
