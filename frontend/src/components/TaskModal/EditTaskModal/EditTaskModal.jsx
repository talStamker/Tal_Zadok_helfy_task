
import TaskModal from "../TaskModal";

export default function EditTaskModal({
    task,
    onClose,
    onEdit
}) {
    return (
        <TaskModal
            mode="edit"
            task={task}
            onClose={onClose}
            onSubmit={onEdit}
        />
    );
}