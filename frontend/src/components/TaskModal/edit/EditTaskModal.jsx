
import TaskModal from "../TaskModal";

export default function EdittaskModal({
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