import  React from 'react';

type AddUserProps = {
  handleAddUser: (name: string, email: string, age: number) => void;
};

const AddUser = () => {
    const name = useRef();
    const email = useRef();
    const age = useRef();
    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
    }

  return (
    <form className="addTodo" onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="姓名" ref={name}></input>
      <input type="email" name="email" placeholder="信箱" ref = {email}></input>
      <input type="number" name="age" placeholder="年齡" ref={age}></input>
      <button>新增使用者</button>
    </form>
  );
};

export default AddUser;
function useRef() {
    throw new Error('Function not implemented.');
}

