
import TaskModal from "../TaskModal";

export default function AddTaskModal({ onClose, onAdd }) {

    const handleAdd = (newtask) => {
        onAdd(newtask);
    };

    return (
        <TaskModal
            mode="add"
            onClose={onClose}
            onSubmit={handleAdd}
        />
    );
}