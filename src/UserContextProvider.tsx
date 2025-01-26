import { createContext, useEffect, useState } from "react";

export interface UserInterface {
	name: string;
	age: number;
	isMarried: boolean;
}

type Id = number | string;

interface UserContextInterface {
	users: UserInterface[] | null;
	addUser: (user: UserInterface) => void;
	updateUser: (id: Id) => void;
	deleteUser: (id: Id) => void;
}

const contextInitialValues = {
	users: null,
	addUser: () => null,
	updateUser: () => null,
	deleteUser: () => null,
};

export const UserContext = createContext<UserContextInterface>(contextInitialValues);

interface Props {
	children: React.ReactNode;
}
const UserContextProvider = (props: Props) => {
	const [users, setUsers] = useState<UserInterface[] | null>(null);

	useEffect(() => setUsers([{ name: "John", age: 16, isMarried: false }]), []);
	const addUser = (user: UserInterface) => null;
	const updateUser = (id: Id) => null;
	const deleteUser = (id: Id) => null;

	return (
		<UserContext.Provider value={{ users, addUser, deleteUser, updateUser }}>
			{props.children}
		</UserContext.Provider>
	);
};

export default UserContextProvider;
// export default UserContextProvider;
