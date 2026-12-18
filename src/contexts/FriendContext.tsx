import { createContext, useContext, useState, type ReactNode } from "react";
import type { Friend } from "../types/Friend";

type FriendContextValue = {
  friends: Friend[];
  addFriend: (friend: Friend) => void;
  removeFriendById: (id: string) => void;
  checkFriendExistsByName: (name: string) => boolean;
  addAmountPaidByFriendId: (id: string, amount: number) => void;
  friendsIds: string[];
  totalFriendsCount: number;
  findFriendTotalById: (id: string) => number;
  findFriendById: (id: string) => Friend;
  
};

const FriendContext = createContext<FriendContextValue | undefined>(undefined);

export const FriendProvider = ({ children }: { children: ReactNode }) => {
  const [friends, setFriends] = useState<Friend[]>([]);

  const addFriend = (friend: Friend) => {
    setFriends(prev => [...prev, friend]);
  };
  const removeFriendById = (id: string) => {
    setFriends(prev => prev.filter(f => f.id !== id));
  };

  const checkFriendExistsByName = (name: string) => {
    return friends.some(friend => friend.name === name);
  };

  const friendsIds: string[] = [];
  friends.map(friend => {
    friendsIds.push(friend.id);
  });
  const addAmountPaidByFriendId = (id: string, amount: number) => {
    if (amount <= 0) throw new Error("Amount must be greater than 0!");
    if (!friends.some(f => f.id === id)) throw new Error("Friend not found!");

    setFriends(prev =>
      prev.map(f =>
        f.id === id ? { ...f, amountPaid: f.amountPaid + amount } : f,
      ),
    );
  };

  const totalFriendsCount = friends.length;

  const findFriendTotalById = (id: string) => {
    const friend = friends.find(friend => friend.id === id);
    if (!friend) throw new Error("Friend not found!");
    return friend.amountPaid;
  };

  const findFriendById = (id: string) => {
    const friend = friends.find(friend => friend.id === id);
    
    if (!friend) throw new Error("Cannot find frined");

    return friend;
  };

  return (
    <FriendContext.Provider
      value={{
        friends,
        addFriend,
        removeFriendById,
        checkFriendExistsByName,
        addAmountPaidByFriendId,
        friendsIds,
        totalFriendsCount,
        findFriendTotalById,
        findFriendById,
      }}
    >
      {children}
    </FriendContext.Provider>
  );
};

export function useFriends() {
  const ctx = useContext(FriendContext);
  if (!ctx) {
    throw new Error("useFriends must be used inside FriendProvider!");
  }
  return ctx;
}
