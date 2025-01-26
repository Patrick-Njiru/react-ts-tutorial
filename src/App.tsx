import User, { Countries } from "./User";
import UserContextProvider from "./UserContextProvider";

const App = () => {
	const fetchUsers = () => {
		return [
			{ name: "Pedro", age: 22, isMarried: false, country: Countries.USA },
			{ name: "Johnson", age: 30, isMarried: true },
		];
	};

	const Users = fetchUsers();

	return (
		<UserContextProvider>
			{Users.map((user) => (
				<User key={user.name + user.age} {...user} />
			))}
		</UserContextProvider>
	);
};

export default App;
