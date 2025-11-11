(function() {
    const { useState } = React;
  
    window.TaskForm = function TaskForm(props) {
      const [text, setText] = useState('');
  
      const handleSubmit = (e) => {
        e.preventDefault();
        props.addTask(text);
        setText('');
      };
  
      return React.createElement(
        'form',
        { onSubmit: handleSubmit },
        React.createElement('input', {
          type: 'text',
          placeholder: 'Новая задача...',
          value: text,
          onChange: (e) => setText(e.target.value)
        }),
        React.createElement('button', { type: 'submit' }, 'Добавить')
      );
    };
  })();
  