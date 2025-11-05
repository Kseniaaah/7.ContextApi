import { useApp } from '../../context';
import { TodoButtons } from '../../components';
import styles from './todoList.module.css';

export const TodoList = () => {
	const {
		displayedTodos,
		isLoading,
		toggleTodoCompleted,
		editTodo,
		removeTodo,
		updatingTodoId,
		deletedTodoId,
	} = useApp();

	if (isLoading) return <div className={styles.loader}></div>;

	return (
		<ul className={styles.list}>
			{displayedTodos.map(({ id, title, completed }) => (
				<li key={id} className={styles.listItem}>
					<div className={styles.todoTitleContainer}>
						<input
							id={id}
							className={styles.listInput}
							type="checkbox"
							checked={completed}
							onChange={() => toggleTodoCompleted(id)}
						/>
						<span className={`${completed ? styles.completed : ''}`} title={title}>
							{title}
						</span>
					</div>

					<TodoButtons
						id={id}
						title={title}
						editTodo={editTodo}
						removeTodo={removeTodo}
						disabledEdit={updatingTodoId === id}
						disabledDelete={deletedTodoId === id}
					/>
				</li>
			))}
		</ul>
	);
};
