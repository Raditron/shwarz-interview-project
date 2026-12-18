import { useState } from "react";
import { useFriends } from "../../../contexts/FriendContext";
import type { AddFriendModalProps } from "./AddFriendModalProps";
import type { Friend } from "../../../types/Friend";
import { styles } from "./AddFriendModalStyles";
import { FiX } from "react-icons/fi";
import { Button } from "../../shared/Button/Button";
import { InputField } from "../../shared/InputField/InputField";

export const AddFriendModal = (props: AddFriendModalProps) => {
  const { isOpen, setIsOpen } = props;

  const { addFriend, checkFriendExistsByName } = useFriends();

  const [friendName, setFriendName] = useState<string>("");

  const [error, setError] = useState<string>("");

  const friend: Friend = {
    id: crypto.randomUUID(),
    name: friendName,
    amountPaid: 0,
  };

  const handleCreateFriend = (friend: Friend) => {
    if (friend.name.trim() === "") {
      setError("Friend name cannot be empty!");
      return;
    }
    if (checkFriendExistsByName(friend.name)) {
      setError("A friend with this name already exists!");
      return;
    }
    addFriend(friend);
    handleClose();
  };

  const handleClose = () => {
    setError("");
    setFriendName("");
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      style={styles.backdrop}
      onClick={e => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div style={styles.modalContainer}>
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>Add a friend</h2>
          <button
            type="button"
            aria-label="Close"
            style={styles.closeButton}
            onClick={handleClose}
          >
            <FiX size={20} aria-hidden="true" />
          </button>
        </div>

        <div style={styles.name}>Name:</div>

        <div style={styles.inputContainer}>
          <InputField
            placeholder="e.g Anna"
            value={friendName}
            onChange={e => {
              setFriendName(e.target.value);
              setError("");
            }}
            isWarning={error !== ""}
          />
        </div>

        {error && <div style={styles.warningLabel}>{error}</div>}

        <div style={styles.buttonContainer}>
          <Button onClick={handleClose} title={"Cancel"} />
          <Button
            onClick={() => handleCreateFriend(friend)}
            title={"Add Friend "}
            isSolid={true}
          />
        </div>
      </div>
    </div>
  );
};
