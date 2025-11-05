import { createContext, useContext, useEffect, useState} from "react";
import { createTodo, readTodos, updateTodo, deleteTodo } from './api';

export const AppContext = createContext(null);

export const useApp = () => useContext(AppContext);

export const AppProvider = ({children}) => {
	const [todos, setTodos] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [isCreating, setIsCreating] = useState(false);
	const [updatingTodoId, setUpdatingTodoId] = useState(null);
	const [deletedTodoId, setDeletedTodoId] = useState(null);

	const [search, setSearch] = useState('');
	const [isSorted, setIsSorted] = useState(false);


	useEffect(() => {
		setIsLoading(true);
		readTodos()
			.then((loadedData) => setTodos(loadedData ?? []))
			.finally(() => setIsLoading(false));
  	}, []);

	const addTodo = (title) => {
		const newTitle = (title ?? '').trim();
		if (!newTitle) return;

		setIsCreating(true);
		createTodo({ title: newTitle, completed: false })
			.then((loadedData) => setTodos((todos) => [...todos, loadedData]))
			.finally(() => setIsCreating(false));
  	};

	const toggleTodoCompleted = (id) => {
		setTodos((todos) =>
			todos.map((todo) =>
				todo.id === id ? { ...todo, completed: !todo.completed } : todo
			)
		);

		const current = todos.find((todo) => todo.id === id);
		const completed = current ? !current.completed : false;

		updateTodo({ id, completed });
  	};

	const editTodo = (id, oldTitle) => {
		const newTitle = window.prompt('Новый текст задачи:', oldTitle ?? '');
		if (!newTitle) return;

		setUpdatingTodoId(id);
		updateTodo({ id, title: newTitle })
			.then(() =>
				setTodos((todos) =>
					todos.map((todo) => (todo.id === id ? { ...todo, title: newTitle } : todo))
				)
			)
			.finally(() => setUpdatingTodoId(null));
	};

	 const removeTodo = (id) => {
		if (!window.confirm('Удалить задачу?')) return;

		setDeletedTodoId(id);

		deleteTodo(id)
			.then(() => setTodos((todos) => todos.filter((todo) => todo.id !== id)))
			.finally(() => setDeletedTodoId(null));
	};

	const filteredTodos = todos.filter((todo) =>
		todo.title.toLowerCase().includes((search || '').toLowerCase())
	);

	const displayedTodos = isSorted
		? [...filteredTodos].sort((a, b) => a.title.localeCompare(b.title))
		: filteredTodos;

	return (
		<AppContext.Provider
			value={{
				todos,
				displayedTodos,

				isLoading,
				isCreating,
				updatingTodoId,
				deletedTodoId,

				search,
				isSorted,
				setSearch,
				setIsSorted,

				addTodo,
				toggleTodoCompleted,
				editTodo,
				removeTodo,
			}}
		>
			{children}
		</AppContext.Provider>
  );
}



