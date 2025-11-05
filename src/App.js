import { AppProvider } from './context';
import { TodoList, ControlPanel } from './components';
import styles from './app.module.css';

export const App = () => {
	return (
		<AppProvider>
			<div className={styles.appContainer}>
				<h3 className={styles.appHeading}>Список дел</h3>
				<ControlPanel />
				<TodoList />
			</div>
		</AppProvider>
	)
};
