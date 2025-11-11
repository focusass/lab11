(function() {
    window.TaskList = function TaskList(props) {
      if (props.tasks.length === 0) {
        return React.createElement('p', null, 'Список пуст');
      }
  
      return React.createElement(
        'ul',
        null,
        props.tasks.map((task, index) =>
          React.createElement(
            'li',
            { key: index },
            task + ' ',
            React.createElement(
              'button',
              { onClick: () => props.removeTask(index) },
              'Удалить'
            )
          )
        )
      );
    };
  })();
  