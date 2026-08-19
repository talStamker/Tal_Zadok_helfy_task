
import { useState } from "react";
import "./DeleteButton.css";

export default function DeleteButton({ handleDelete }) {
    const [confirming, setConfirming] = useState(false);

    if (confirming) {
        return (
            <div className="delete-confirmation">
                <span>Are you sure?</span>

                <button
                    type="button"
                    className="confirm-delete"
                    onClick={handleDelete}
                >
                    Delete
                </button>

                <button
                    type="button"
                    className="cancel-delete"
                    onClick={() => setConfirming(false)}
                >
                    Cancel
                </button>
            </div>
        );
    }

    return (
        <button
            type="button"
            className="delete-button"
            onClick={() => setConfirming(true)}
        >
            <i className="bi bi-trash-fill"></i>
        </button>
    );
}