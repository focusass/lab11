(function() {
    const { useState, useEffect } = React;
  
    function App() {
      const [tasks, setTasks] = useState(
        JSON.parse(localStorage.getItem('tasks')) || []
      );
  
      useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
      }, [tasks]);
  
      const addTask = (text) => {
        if (text.trim() === '') return;
        setTasks([...tasks, text]);
      };
  
      const removeTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
      };
  
      return React.createElement(
        'div',
        { style: { padding: '20px' } },
        React.createElement('h2', null, 'Список задач'),
        React.createElement(TaskForm, { addTask }),
        React.createElement(TaskList, { tasks, removeTask })
      );
    }
  
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(React.createElement(App));
  })();
  