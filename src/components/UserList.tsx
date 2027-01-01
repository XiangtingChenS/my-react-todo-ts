import type { User as UserType} from "../types/type";
import User from "./User";

type UserListProps = {
  users: UserType[];
  handleDeleteUser: (id: string) => void;
};

const UserList = ({ users, handleDeleteUser }: UserListProps) => {
  return (
    <div className="cards">
      {users.map((user) => (
        <User key={user.id} user={user} handleDeleteUser={handleDeleteUser} />
      ))}
    </div>
  );
};

export default UserList;
