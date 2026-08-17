
import TaskModal from "../taskModal";

export default function AddtaskModal({ onClose, onAdd }) {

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