import styles from './todoButtons.module.css';

export const TodoButtons = ({
	id,
	title,
	editTodo,
	removeTodo,
	disabledEdit,
	disabledDelete,
}) => (
	<div className={styles.todoButtonsContainer}>
		<button
			className={styles.editButton}
			onClick={() => editTodo(id, title)}
			title="Редактировать"
			disabled={disabledEdit}
		>
			<span className={styles.todoEditIcon}></span>
		</button>

		<button
			className={styles.deleteButton}
			onClick={() => removeTodo(id)}
			title="Удалить"
			disabled={disabledDelete}
		>
			<span className={styles.todoDeleteIcon}></span>
		</button>
	</div>
);
