import React, { useState } from "react";

const UserProfileEditor = ({ user, onUpdate }: Props) => {
	const [form, setForm] = useState<UserProfile>({
		name: "",
		email: "",
	});

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
		e.preventDefault();
		onUpdate({ ...user, ...form });
	};

	return (
		<form onSubmit={handleSubmit}>
			<div>
				<label htmlFor='name'>Name:</label>
				<input type='text' name='name' value={user.name} onChange={handleChange} />
			</div>
			<div>
				<label htmlFor='email'>Email:</label>
				<input type='email' name='email' value={user.email} onChange={handleChange} />
			</div>
		</form>
	);
};

export default UserProfileEditor;

// interfaces are hoistable
interface Props {
	user: UserProfile;
	onUpdate: (user: UserProfile) => void;
}

interface UserProfile {
	name: string;
	email: string;
}
