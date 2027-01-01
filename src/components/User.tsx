import type { User as UserType} from "../types/type";

type UserListProps = {
  user: UserType;
  handleDeleteUser: (id: string) => void;
};

const User = ({user, handleDeleteUser} : UserListProps) => {
  return (
    <div className="card" key={user.id}>
      <p>ID: {user.id}</p>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>
      <button className="delete" onClick={() => handleDeleteUser(user.id)}>
        Delete User
      </button>
    </div>
  );
};
export default User;
