import { useState } from "react";
import { useFriends } from "../../contexts/FriendContext";
import { AddFriendModal } from "./AddFriendModal/AddFriendModal";
import { FriendList } from "./FriendList/FriendList";
import { Panel } from "../shared/Panel/Panel";
import { Button } from "../shared/Button/Button";
import { Separator } from "../shared/Separator/Separator";
import { InputField } from "../shared/InputField/InputField";
import { styles } from "./FriendsPanelStyles";

const FriendsPanel = () => {
  const { friends, totalFriendsCount } = useFriends();

  const [friendModalIsOpen, setFriendModalIsOpen] = useState<boolean>(false);

  const [filterValue, setFilterValue] = useState<string>("");

  const search = filterValue.trim().toLowerCase();
  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(search),
  );

  const handleOpenFriendModal = () => {
    setFriendModalIsOpen(true);
  };

  return (
    <Panel title={`Friends (${totalFriendsCount})`}>
      <div>
        <div style={styles.searchHeader}>
          <InputField
            value={filterValue}
            onChange={e => setFilterValue(e.target.value)}
            placeholder="Search friends"
          />
          <Button title={"Add"} onClick={handleOpenFriendModal} />
        </div>
        <div style={styles.separator}>
          <Separator />
        </div>
        <div>
          <FriendList friends={filteredFriends} />
        </div>
        <AddFriendModal
          isOpen={friendModalIsOpen}
          setIsOpen={setFriendModalIsOpen}
        />
      </div>
    </Panel>
  );
};
export default FriendsPanel;
