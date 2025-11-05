import { useApp } from '../../context';
import { useState } from 'react';
import styles from './controlPanel.module.css';

export const ControlPanel = () => {
	const {
		isCreating,
		search,
		isSorted,
		setSearch,
		setIsSorted,
		addTodo
	} = useApp();

  	const [inputValue, setInputValue] = useState('');

	const handleAddTodo = () => {
		addTodo(inputValue);

		setInputValue('');
	};

	const handleInputChange = (event) => setInputValue(event.target.value);
	const hadnleSortTodos = () => setIsSorted((value) => !value);
	const handleSearchTodo = (event) => setSearch(event.target.value);

	return (
    	<div className={styles.todoControlPanelContainer}>
			<div className={styles.todoTextInputContainer}>
				<input
					className={styles.todoTextInput}
					placeholder="Введите новое дело"
					type="text"
					value={inputValue}
					onChange={handleInputChange}
				/>

				<div className={styles.todoTextInputButtonsContainer}>
					<button
						className={styles.addItemButton}
						onClick={handleAddTodo}
						disabled={isCreating || inputValue.trim() === ''}
						>
							{isCreating ? 'Добавляем…' : 'Добавить дело'}
					</button>

					<button
						className={styles.sortButton}
						onClick={hadnleSortTodos}
						title={isSorted ? 'Выключить сортировку' : 'Включить сортировку по алфавиту'}
					>
						<span className={styles.sortButtonIcon}></span>
					</button>
				</div>
			</div>

			<input
				className={styles.todoSearchInput}
				placeholder='Поиск дел'
				type="text"
				value={search}
				onChange={handleSearchTodo}
			/>
		</div>
  	);
}
