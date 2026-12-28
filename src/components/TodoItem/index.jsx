import { useState } from "react";
import "./index.css";

const TodoItem = (prop) => {
	const { eachItem, onChangeStatus, onDeleteItem } = prop;
	const { id, name, active } = eachItem;

	const changeStatusClick = () => {
		onChangeStatus(id);
	};

	const deleteItem = () => {
		onDeleteItem(id);
	};

	return (
		<div className="todo-item">
			<input type="checkbox" checked={active} onChange={changeStatusClick} />
			<h3 className={active ? "completed" : ""}>{name}</h3>
			<div className="button-container">
				<button type="button" onClick={deleteItem} className="delete-button">
					Delete
				</button>
			</div>
		</div>
	);
};

export default TodoItem;
