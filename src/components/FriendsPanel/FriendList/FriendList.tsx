import type { Friend } from "../../../types/Friend";
import { listReset } from "../../../shared/listReset";
import { FriendListItem } from "./FriendListItem.tsx/FriendListItem";

export const FriendList = ({ friends }: { friends: Friend[] }) => {
  if (friends.length === 0) return <p>Cannot find any friends!</p>;
  return (
    <ul role="list" style={listReset}>
      {friends.map((friend, index) => (
        <FriendListItem
          friend={friend}
          key={friend.id}
          isLast={index === friends.length - 1}
        />
      ))}
    </ul>
  );
};
