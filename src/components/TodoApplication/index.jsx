import { Component } from "react";
import TodoItem from "../TodoItem";
import "./index.css";

class TodoApplication extends Component {
	state = {
		todos: JSON.parse(localStorage.getItem("todo")) || [],
		taskName: "",
	};

	onChangeInputValue = (event) => {
		this.setState({ taskName: event.target.value });
	};

	onChangeStatus = (id) => {
		const { todos } = this.state;
		const newTodos = todos.map((eachItem) => {
			if (eachItem.id === id) {
				return {
					...eachItem,
					active: !eachItem.active,
				};
			}
			return eachItem;
		});

		this.setState({ todos: newTodos });
	};

	onSubmitTodo = () => {
		const { taskName } = this.state;
		// This can checks wheather the task is empty or not
		if (taskName === "") {
			alert("Task Should not be empty");
			return;
		}
		const newTodo = {
			id: crypto.randomUUID(),
			name: this.state.taskName,
			active: false,
		};

		let newList = [...this.state.todos, newTodo];
		// console.log(newList);
		this.setState({ todos: newList, taskName: "" });
	};

	onDeleteItem = (id) => {
		const { todos } = this.state;
		const filteredTodos = todos.filter((each) => {
			if (each.id !== id) {
				return each;
			}
		});
		this.setState({ todos: filteredTodos });
	};

	filterActiveElements = () => {
		const { todos } = this.state;
		const filteredTodos = todos.filter((ele) => ele.active === false);
		return filteredTodos.length;
	};

	filterCompleteElements = () => {
		const { todos } = this.state;
		const filteredTodos = todos.filter((ele) => ele.active === true);
		return filteredTodos.length;
	};

	saveTodos = () => {
		const { todos } = this.state;
		if (todos.length === 0) {
			alert("The todo list is empty");
			return;
		}
		localStorage.setItem("todo", JSON.stringify(todos));
		alert("Todos Saved Successfully");
	};

	clearTodos = () => {
		const localData = localStorage.getItem("todo");
		console.log(localData);
		if (localData === null) {
			alert("Nothing there to Clear");
			return;
		}
		localStorage.removeItem("todo");
		this.setState({ todos: [] });
		alert("Todos Cleared Successfully");
	};

	render() {
		const { taskName, todos } = this.state;

		return (
			<div className="todo-container">
				<div className="text-container">
					<h1 className="main-heading">TASK FLOW APPLICATION</h1>
					<ul className="list-items">
						<li>Plan</li>
						<li>Organize</li>
						<li>Get Things Done</li>
					</ul>
				</div>
				<div className="input-container">
					<input
						type="text"
						placeholder="Enter a new todo..."
						className="input-todo"
						onChange={this.onChangeInputValue}
						value={taskName}
					/>
					<button
						type="button"
						className="button-style"
						onClick={this.onSubmitTodo}
					>
						+ Add Task
					</button>
				</div>
				<div className="buttons-container">
					<div>
						<button type="button" className="button-style sort-button all">
							All({todos.length})
						</button>
						<button type="button" className="button-style sort-button pending">
							Active({this.filterActiveElements()})
						</button>
						<button
							type="button"
							className="button-style sort-button completed-btn"
						>
							Completed({this.filterCompleteElements()})
						</button>
					</div>
					<div>
						<button
							type="button"
							className="button-style save-button"
							onClick={this.saveTodos}
						>
							Save Tasks
						</button>
						<br />
						<button
							type="button"
							className="button-style save-button clear-button"
							onClick={this.clearTodos}
						>
							Clear Tasks
						</button>
					</div>
				</div>
				<ul className="unordered-container">
					{todos.length === 0 ? (
						<div className="no-todos-container">
							<img
								src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxivFBPGgZ-71iFvM6T3_IERZqZ_aczixL9SWyYAP0pQ&s=10"
								alt="no-todos"
								className="not-found"
							/>
						</div>
					) : (
						todos.map((ele) => (
							<TodoItem
								eachItem={ele}
								onChangeStatus={this.onChangeStatus}
								onDeleteItem={this.onDeleteItem}
								key={ele.id}
							/>
						))
					)}
				</ul>
			</div>
		);
	}
}

export default TodoApplication;
